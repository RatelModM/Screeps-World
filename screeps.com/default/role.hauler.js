const limits = require('limits');

// Скільки тримати в Power Spawn (поповнюємо, коли стає менше половини)
const PS_POWER_MAX  = 100;
const PS_ENERGY_MAX = 5000;
// Енергію для Power Spawn беремо зі storage лише якщо там її більше за це
const PS_ENERGY_STORAGE_MIN = 185000;

function getPowerSpawn(room) {
    if (room.memory.psId) {
        const ps = Game.getObjectById(room.memory.psId);
        if (ps && ps.structureType === STRUCTURE_POWER_SPAWN) return ps;
        delete room.memory.psId;
    }

    const ps = room.find(FIND_MY_STRUCTURES, {
        filter: s => s.structureType === STRUCTURE_POWER_SPAWN
    })[0];

    if (ps) room.memory.psId = ps.id;
    return ps || null;
}

// Що віднести в Power Spawn. Повертає { res, amount } або null.
// Викликається ТІЛЬКИ коли більше немає завдань (найнижчий пріоритет).
function findPowerSpawnJob(creep) {
    const ps = getPowerSpawn(creep.room);
    const st = creep.room.storage;
    if (!ps || !st) return null;

    const free = creep.store.getFreeCapacity();

    const power = ps.store[RESOURCE_POWER] || 0;
    if (power < PS_POWER_MAX / 2 && (st.store[RESOURCE_POWER] || 0) > 0) {
        return { res: RESOURCE_POWER,
                 amount: Math.min(PS_POWER_MAX - power, st.store[RESOURCE_POWER], free) };
    }

    const energy = ps.store[RESOURCE_ENERGY] || 0;
    if (energy < PS_ENERGY_MAX / 2 && (st.store[RESOURCE_ENERGY] || 0) > PS_ENERGY_STORAGE_MIN) {
        return { res: RESOURCE_ENERGY,
                 amount: Math.min(PS_ENERGY_MAX - energy, free) };
    }
    return null;
}

var roleHauler = {
    run: function(creep) {
        // 1. ПЕРЕМИКАННЯ СТАНІВ (і скидання кешу цілі при зміні стану)
        if (creep.memory.delivering && creep.store.getUsedCapacity() == 0) {
            creep.memory.delivering = false;
            delete creep.memory.targetId;
            delete creep.memory.psFeed;
            delete creep.memory.withdrawAmount;
        }
        if (!creep.memory.delivering && creep.store.getFreeCapacity() == 0) {
            creep.memory.delivering = true;
            delete creep.memory.targetId;
        }

        // =========================================================================
        // 2. ЛОГІКА ДОСТАВКИ (Має вантаж)
        // =========================================================================
        if (creep.memory.delivering) {
            var carriedResources = Object.keys(creep.store);
            var mineralType = carriedResources.find(r => r !== RESOURCE_ENERGY);
            var resourceToTransfer = mineralType || RESOURCE_ENERGY;

            // Отримуємо кешовану ціль
            var target = Game.getObjectById(creep.memory.targetId);

            // Перевіряємо, чи ціль все ще актуальна (чи є куди зливати)
            if (target && target.store.getFreeCapacity(resourceToTransfer) === 0) {
                target = null;
                delete creep.memory.targetId;
            }

            // --- POWER SPAWN: несемо для нього -> їдемо прямо туди ---
            if (!target && creep.memory.psFeed) {
                var ps = getPowerSpawn(creep.room);
                if (ps && ps.store.getFreeCapacity(resourceToTransfer) > 0) {
                    target = ps;
                } else {
                    delete creep.memory.psFeed; // заповнений -> звичайна логіка
                }
            }

            // ПОШУК НОВОЇ ЦІЛІ (виконується ТІЛЬКИ якщо немає кешованої)
            if (!target) {
                if (mineralType) {
                    let terminal = creep.room.terminal;
                    let storage = creep.room.storage;

                    // 1. Термінал (є місце і рівень нижче target)
                    let terminalLimit = limits.get(STRUCTURE_TERMINAL, mineralType);
                    let terminalHasSpace = !!terminal
                        && terminalLimit.target > 0
                        && (terminal.store[mineralType] || 0) < terminalLimit.target
                        && terminal.store.getFreeCapacity(mineralType) > 0;

                    // 2. Фабрика (за лімітом target)
                    var factory = creep.room.find(FIND_MY_STRUCTURES, {
                        filter: (s) => {
                            if (s.structureType !== STRUCTURE_FACTORY) return false;
                            const fLimit = limits.get(STRUCTURE_FACTORY, mineralType);
                            return fLimit.target > 0
                                && (s.store[mineralType] || 0) < fLimit.target
                                && s.store.getFreeCapacity(mineralType) > 0;
                        }
                    })[0];

                    // Пріоритет: Термінал -> Фабрика -> Storage
                    target = (terminalHasSpace ? terminal : null) || factory || storage;
                }
                else {
                    // Енергія -> Спавни / Екстеншени
                    target = creep.pos.findClosestByRange(FIND_MY_STRUCTURES, {
                        filter: (s) => (s.structureType == STRUCTURE_SPAWN || s.structureType == STRUCTURE_EXTENSION) &&
                                       s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
                    });

                    // Тавери (< 50%)
                    if (!target) {
                        target = creep.pos.findClosestByRange(FIND_MY_STRUCTURES, {
                            filter: (s) => s.structureType == STRUCTURE_TOWER &&
                                           s.store[RESOURCE_ENERGY] < (s.store.getCapacity(RESOURCE_ENERGY) / 2)
                        });
                    }

                    // Storage
                    if (!target && creep.room.storage) {
                        target = creep.room.storage;
                    }
                }

                if (target) creep.memory.targetId = target.id;
            }

            // ДІЯ
            if (target) {
                if (creep.transfer(target, resourceToTransfer) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(target, {reusePath: 50});
                }
            }
        }
        // =========================================================================
        // 3. ЛОГІКА ЗАПРАВКИ (Порожній)
        // =========================================================================
        else {
            var targetSource = Game.getObjectById(creep.memory.targetId);
            var resourceToWithdraw = creep.memory.withdrawRes || RESOURCE_ENERGY;

            // Перевіряємо, чи в джерелі ще залишились ресурси
            var minLeft = creep.memory.psFeed ? 1 : 100;
            if (targetSource && (targetSource.store[resourceToWithdraw] || 0) < minLeft) {
                targetSource = null;
                delete creep.memory.targetId;
                delete creep.memory.withdrawRes;
                delete creep.memory.psFeed;
                delete creep.memory.withdrawAmount;
            }

            // ПОШУК НОВОГО ДЖЕРЕЛА (виконується ТІЛЬКИ якщо немає кешованого)
            if (!targetSource) {
                var needsEnergy = creep.pos.findClosestByRange(FIND_MY_STRUCTURES, {
                    filter: (s) => (s.structureType == STRUCTURE_SPAWN || s.structureType == STRUCTURE_EXTENSION) &&
                                   s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
                });

                // КРОК 1: База голодна -> Storage / Terminal
                if (needsEnergy) {
                    var storage = creep.room.storage;
                    var terminal = creep.room.terminal;

                    let storageEnergy = storage ? storage.store[RESOURCE_ENERGY] : 0;
                    let terminalEnergy = terminal ? terminal.store[RESOURCE_ENERGY] : 0;

                    if (storageEnergy >= 50000) {
                        targetSource = storage;
                    } else if (terminalEnergy > 0) {
                        targetSource = terminal;
                    } else if (storageEnergy > 0) {
                        targetSource = storage;
                    }
                    resourceToWithdraw = RESOURCE_ENERGY;
                }

                // КРОК 2: База сита -> Контейнери
                if (!targetSource) {
                    // А. Контейнери з енергією (> 700)
                    targetSource = creep.pos.findClosestByRange(FIND_STRUCTURES, {
                        filter: (s) => s.structureType == STRUCTURE_CONTAINER && s.store[RESOURCE_ENERGY] > 700
                    });
                    resourceToWithdraw = RESOURCE_ENERGY;

                    // Б. Контейнери з мінералами (> 499)
                    if (!targetSource) {
                        var mineralContainer = creep.pos.findClosestByRange(FIND_STRUCTURES, {
                            filter: (s) => s.structureType == STRUCTURE_CONTAINER &&
                                           Object.keys(s.store).some(r => r !== RESOURCE_ENERGY && s.store[r] > 499)
                        });

                        if (mineralContainer) {
                            targetSource = mineralContainer;
                            resourceToWithdraw = Object.keys(mineralContainer.store).find(r => r !== RESOURCE_ENERGY && mineralContainer.store[r] > 0);
                        }
                    }
                }

                // КРОК 3 (НАЙНИЖЧИЙ ПРІОРИТЕТ): завдань немає -> годуємо Power Spawn
                if (!targetSource) {
                    var job = findPowerSpawnJob(creep);
                    if (job) {
                        targetSource = creep.room.storage;
                        resourceToWithdraw = job.res;
                        creep.memory.psFeed = true;
                        creep.memory.withdrawAmount = job.amount;
                    }
                }

                if (targetSource) {
                    creep.memory.targetId = targetSource.id;
                    creep.memory.withdrawRes = resourceToWithdraw;
                }
            }

            // ДІЯ
            if (targetSource) {
                var amount = creep.memory.psFeed ? creep.memory.withdrawAmount : undefined;
                var wr = amount
                    ? creep.withdraw(targetSource, resourceToWithdraw, amount)
                    : creep.withdraw(targetSource, resourceToWithdraw);

                if (wr == ERR_NOT_IN_RANGE) {
                    creep.moveTo(targetSource, {reusePath: 20});
                } else if (wr == OK && creep.memory.psFeed) {
                    // Взяли рівно стільки, скільки треба -> одразу їдемо в Power Spawn
                    creep.memory.delivering = true;
                    delete creep.memory.targetId;
                    delete creep.memory.withdrawRes;
                    delete creep.memory.withdrawAmount;
                } else if (wr != OK && creep.memory.psFeed) {
                    // Не вийшло (наприклад, не вистачило) -> скинути й спробувати заново
                    delete creep.memory.targetId;
                    delete creep.memory.withdrawRes;
                    delete creep.memory.withdrawAmount;
                    delete creep.memory.psFeed;
                }
            } else if (creep.store.getUsedCapacity() > 0) {
                creep.memory.delivering = true;
                delete creep.memory.targetId;
            }
        }
    }
};

module.exports = roleHauler;