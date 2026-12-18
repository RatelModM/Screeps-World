// === 1. ІНІЦІАЛІЗАЦІЯ ПРОФАЙЛЕРА ===
const profiler = require('screeps-profiler');

// Увімкнення профайлера та експорт у глобальний контекст для консолі
profiler.enable();
global.profiler = profiler;

// === 2. ІМПОРТ МОДУЛІВ ===
var roleUpgrader = require('role.upgrader');
var roleHarvester = require('role.harvester');
var roleBuilder = require('role.builder');
var roleDefender = require('role.defender');
var roleMiner = require('role.miner');
var roleHauler = require('role.hauler');
var roleRemoteBuilder = require('role.remoteBuilder');
var roleReserver = require('role.reserver');
var roleSherpa = require('role.sherpa');
var roleRemoteMiner = require('role.remoteMiner');
var roleRemoteMinerHauler = require('role.remoteMinerHauler');
var roleRemoteHauler = require('role.remoteHauler');
var roleLinkerStorage = require('role.linkerStorage');
var roleClaimer = require('role.claimer');
var roleMineralMiner = require('role.mineralMIner');
const roleSicario = require('roleSicario');
const roleOperator = require('role.operator');

var industry = require('industry');
var marketManager = require('marketManager');

const manageSpawns = require('spawner');
const getAllCounts = require('counts');
const manageLinks = require('links');
const { spawnPowerCreepInRoom } = require('powerCreepSpawn');

// === 3. РЕЄСТРАЦІЯ МОДУЛІВ У ПРОФАЙЛЕРІ ===
profiler.registerObject(roleUpgrader, 'roleUpgrader');
profiler.registerObject(roleHarvester, 'roleHarvester');
profiler.registerObject(roleBuilder, 'roleBuilder');
profiler.registerObject(roleDefender, 'roleDefender');
profiler.registerObject(roleMiner, 'roleMiner');
profiler.registerObject(roleHauler, 'roleHauler');
profiler.registerObject(roleRemoteBuilder, 'roleRemoteBuilder');
profiler.registerObject(roleReserver, 'roleReserver');
profiler.registerObject(roleSherpa, 'roleSherpa');
profiler.registerObject(roleRemoteMiner, 'roleRemoteMiner');
profiler.registerObject(roleRemoteMinerHauler, 'roleRemoteMinerHauler');
profiler.registerObject(roleRemoteHauler, 'roleRemoteHauler');
profiler.registerObject(roleLinkerStorage, 'roleLinkerStorage');
profiler.registerObject(roleClaimer, 'roleClaimer');
profiler.registerObject(roleMineralMiner, 'roleMineralMiner');
profiler.registerObject(roleOperator, 'roleOperator');

profiler.registerObject(industry, 'industry');
profiler.registerObject(marketManager, 'marketManager');

profiler.registerFN(manageSpawns, 'manageSpawns');
profiler.registerFN(getAllCounts, 'getAllCounts');
profiler.registerFN(manageLinks, 'manageLinks');
profiler.registerFN(spawnPowerCreepInRoom, 'spawnPowerCreepInRoom');

// Допоміжний кешований пошук PowerSpawn (економить CPU при 18/20)
function getCachedPowerSpawn(room) {
    if (!room) return null;

    if (room.memory.psId) {
        const ps = Game.getObjectById(room.memory.psId);
        if (ps && ps.structureType === STRUCTURE_POWER_SPAWN) {
            return ps;
        }
        delete room.memory.psId;
    }

    const ps = room.find(FIND_MY_STRUCTURES, {
        filter: s => s.structureType === STRUCTURE_POWER_SPAWN
    })[0];

    if (ps) {
        room.memory.psId = ps.id;
        return ps;
    }
    return null;
}

// === 4. ОСНОВНИЙ ЦИКЛ ===
module.exports.loop = function () {
    profiler.wrap(function () {

        // Очищення пам'яті
        for (var name in Memory.creeps) {
            if (!Game.creeps[name]) {
                delete Memory.creeps[name];
                console.log('Очищення пам\'яті неіснуючого кріпа:', name);
            }
        }

        // Отримання кількості кріпів та об'єктів
        const counts = getAllCounts();
        const {
            towers,
        } = counts;

        // === ЛОГІКА ВЕЖ ===
        const shouldRepair = (Game.time % 10 === 0);

        let towersByRoom = {};
        for (let tower of towers) {
            if (!towersByRoom[tower.room.name]) towersByRoom[tower.room.name] = [];
            towersByRoom[tower.room.name].push(tower);
        }

        for (let roomName in towersByRoom) {
            let roomTowers = towersByRoom[roomName];
            let room = Game.rooms[roomName];
            if (!room) continue;

            let hostiles = room.find(FIND_HOSTILE_CREEPS);
            let targetHostile = null;
            if (hostiles.length > 0) {
                targetHostile = hostiles.find(c => c.getActiveBodyparts(HEAL) > 0) || hostiles[0];
            }

            let injuredCreep = null;
            if (!targetHostile) {
                injuredCreep = room.find(FIND_MY_CREEPS, { filter: c => c.hits < c.hitsMax })[0];
            }

            let urgentRepair = null;
            let defensiveRepair = null;

            if (!targetHostile && !injuredCreep && shouldRepair) {
                urgentRepair = room.find(FIND_STRUCTURES, {
                    filter: (s) => (s.structureType === STRUCTURE_ROAD || s.structureType === STRUCTURE_CONTAINER) &&
                        s.hits < s.hitsMax * 0.9
                })[0];

                if (!urgentRepair) {
                    defensiveRepair = room.find(FIND_STRUCTURES, {
                        filter: (s) => s.structureType === STRUCTURE_RAMPART && s.hits < 1000000
                    })[0] || room.find(FIND_STRUCTURES, {
                        filter: (s) => s.structureType === STRUCTURE_WALL && s.hits < 1000000
                    })[0];
                }
            }

            for (let tower of roomTowers) {
                if (targetHostile) {
                    tower.attack(targetHostile);
                } else if (injuredCreep) {
                    tower.heal(injuredCreep);
                } else if (shouldRepair && tower.store[RESOURCE_ENERGY] > 500) {
                    if (urgentRepair) {
                        tower.repair(urgentRepair);
                    } else if (defensiveRepair) {
                        tower.repair(defensiveRepair);
                    }
                }
            }
        }

        // Логіка Лінків
        manageLinks();

        // Автоматичне створення звичайних кріпів
        manageSpawns(counts);

        // Industry + Power Spawn (з кешем ID і порогом по bucket)
        for (let roomName in Game.rooms) {
            let room = Game.rooms[roomName];
            if (room.controller && room.controller.my) {
                industry.run(room);

                if (room.controller.level >= 8 && Game.cpu.bucket > 2000) {
                    const ps = getCachedPowerSpawn(room);
                    if (ps && ps.store[RESOURCE_POWER] >= 10 && ps.store[RESOURCE_ENERGY] >= 1000) {
                        ps.processPower();
                    }
                }
            }
        }

        // marketManager
        if (Game.time % 5 === 0) {
            marketManager.run();
        }

        // Запуск логіки звичайних кріпів
        for (var name in Game.creeps) {
            var creep = Game.creeps[name];

            if (creep.memory.role == 'harvester') roleHarvester.run(creep);
            if (creep.memory.role == 'upgrader') roleUpgrader.run(creep);
            if (creep.memory.role == 'builder') roleBuilder.run(creep);
            if (creep.memory.role == 'defender') roleDefender.run(creep);
            if (creep.memory.role == 'miner') roleMiner.run(creep);
            if (creep.memory.role == 'hauler') roleHauler.run(creep);
            if (creep.memory.role == 'remoteBuilder') roleRemoteBuilder.run(creep);
            if (creep.memory.role == 'reserver') roleReserver.run(creep);
            if (creep.memory.role == 'sherpa') roleSherpa.run(creep);
            if (creep.memory.role == 'remoteMiner') roleRemoteMiner.run(creep);
            if (creep.memory.role == 'remoteHauler') roleRemoteHauler.run(creep);
            if (creep.memory.role == 'linkerStorage') roleLinkerStorage.run(creep);
            if (creep.memory.role == 'claimer') roleClaimer.run(creep);
            if (creep.memory.role == 'mineralMIner') roleMineralMiner.run(creep);
            if (creep.memory.role == 'remoteMinerHauler') roleRemoteMinerHauler.run(creep);
            if (creep.memory.role == 'sicario') roleSicario.run(creep);
        }

                // === POWER CREEPS (Op1, Op2, ...) ===
        for (const name in Game.powerCreeps) {
                const pc = Game.powerCreeps[name];
                if (!pc.ticksToLive) {
                    const roomName = pc.memory && pc.memory.homeRoom;
                    if (!roomName) continue; // не спавнимо, поки не задана кімната

                    const targetRoom = Game.rooms[roomName];
                    const spawnRes = spawnPowerCreepInRoom(pc, targetRoom);

                    if (spawnRes !== OK && spawnRes !== ERR_TIRED && Game.time % 50 === 0) {
                        console.log(`[${name}] spawn status: ${spawnRes}`);
                    }
                } else {
                    roleOperator.run(pc);
                }
            }
        console.log(`🪣 Bucket: ${Game.cpu.bucket} / 10000 | CPU Used: ${Game.cpu.getUsed().toFixed(2)}`);
    });
    // Game.cpu.generatePixel()
};