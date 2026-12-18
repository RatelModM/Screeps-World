var roleRemoteBuilder = {
    run: function(creep) {
        

        // --- 2. ПЕРЕМИКАННЯ СТАНІВ ---
        if(creep.memory.building && creep.store[RESOURCE_ENERGY] == 0) {
            creep.memory.building = false;
                  }
        if(!creep.memory.building && creep.store.getFreeCapacity() == 0) {
            creep.memory.building = true;
            }

       // - 3. ЛОГІКА ДІЙ (Має енергію) ---
        if(creep.memory.building) {
            // Йдемо до цільової кімнати
            if(creep.room.name !== creep.memory.targetRoom) {
                const exitDir = creep.room.findExitTo(creep.memory.targetRoom);
                const exit = creep.pos.findClosestByPath(exitDir);
                // Захист: якщо шлях знайдено, йдемо до виходу. Інакше - просто по координатах
                if (exit) {
                    creep.moveTo(exit, {visualizePathStyle: {stroke: '#ffffff'}});
                } else {
                    creep.moveTo(new RoomPosition(25, 25, creep.memory.targetRoom));
                }
            } 
            // МИ В ЦІЛЬОВІЙ КІМНАТІ
            else {
                // 1. Спочатку заправляємо вежі (Tower)
                    var tower = creep.pos.findClosestByRange(FIND_STRUCTURES, {
                        filter: (structure) => {
                            return structure.structureType == STRUCTURE_TOWER &&
                                structure.store.getFreeCapacity(RESOURCE_ENERGY) > 200;
                        }
                    });

                    if (tower) {
                        if (creep.transfer(tower, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                            creep.moveTo(tower, { visualizePathStyle: { stroke: '#ffaa00' } });
                        }
                    }
                    // 2. Якщо вежі повні — будуємо
                    else {
                        var target = creep.pos.findClosestByRange(FIND_CONSTRUCTION_SITES);
                        if (target) {
                            if (creep.build(target) == ERR_NOT_IN_RANGE) {
                                creep.moveTo(target, { visualizePathStyle: { stroke: '#ffffff' } });
                            }
                        }

                    // 2.5. Ремонтуємо стіни та рампарти, якщо в них менше 100 хітів
                    else {
                        var damagedWallOrRampart = creep.pos.findClosestByRange(FIND_STRUCTURES, {
                            filter: (structure) => {
                                return (structure.structureType == STRUCTURE_WALL ||
                                        structure.structureType == STRUCTURE_RAMPART) &&
                                    structure.hits < 200;
                            }
                        });

                        if (damagedWallOrRampart) {
                            if (creep.repair(damagedWallOrRampart) == ERR_NOT_IN_RANGE) {
                                creep.moveTo(damagedWallOrRampart, { visualizePathStyle: { stroke: '#00ffaa' } });
                            }
                        }
                        // 3. Якщо немає будівництв, вежам енергія не потрібна і стіни/рампарти < 100 відсутні — покращуємо контролер
                        else {
                            if (creep.upgradeController(creep.room.controller) == ERR_NOT_IN_RANGE) {
                                creep.moveTo(creep.room.controller, { reusePath: 50, visualizePathStyle: { stroke: '#ffff00' } }); // Жовта лінія
                            }
                        }
                    }
                }
            }
        }
        
        // --- 4. ЛОГІКА ЗБОРУ (Немає енергії) ---
        else {
            if(creep.room.name !== creep.memory.targetRoom) {
                creep.moveTo(new RoomPosition(25, 25, creep.memory.targetRoom), {
                    reusePath: 50, 
                    visualizePathStyle: {stroke: '#ffaa00'}
                });
            }
             else {
    // ШУКАЄМО ЕНЕРГІЮ В ЦІЛЬОВІЙ КІМНАТІ

                // 1. Спочатку підбираємо те, що впало (Dropped)
                let dropped = creep.pos.findClosestByRange(FIND_DROPPED_RESOURCES, {
                    filter: r => r.resourceType == RESOURCE_ENERGY && r.amount > 900
                });

                if (dropped) {
                    if (creep.pickup(dropped) == ERR_NOT_IN_RANGE) {
                        creep.moveTo(dropped, { maxRooms: 1 });
                    }
                }
                // 2. Потім беремо зі Storage / Container / Terminal
                else {
                    let source = null;

                    // Storage (якщо є і в ньому багато енергії)
                    if (creep.room.storage && creep.room.storage.store[RESOURCE_ENERGY] > 50000) {
                        source = creep.room.storage;
                    } else {
                        // Найближчий контейнер з енергією
                        source = creep.pos.findClosestByRange(FIND_STRUCTURES, {
                            filter: (s) => s.structureType == STRUCTURE_CONTAINER &&
                                        s.store[RESOURCE_ENERGY] > 700
                        });

                        // Terminal (якщо контейнера немає, а в терміналі енергії більше за його target)
                        if (!source && creep.room.terminal && creep.room.terminal.store[RESOURCE_ENERGY] > 30000) {
                            source = creep.room.terminal;
                        }
                    }

                    if (source) {
                        if (creep.withdraw(source, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                            creep.moveTo(source, { reusePath: 30, maxRooms: 1 });
                        }
                    }
                    else {
                        let activeSource = creep.pos.findClosestByRange(FIND_SOURCES_ACTIVE);
                        if (activeSource) {
                            if (creep.harvest(activeSource) == ERR_NOT_IN_RANGE) {
                                creep.moveTo(activeSource, { reusePath: 50, maxRooms: 1, visualizePathStyle: { stroke: '#ffaa00' } });
                            }
                        }
                    }
                }
            }
        }
    }
};

module.exports = roleRemoteBuilder;