const roleSherpa = {
    /** @param {Creep} creep **/
    run: function(creep) {
        // Перемикання станів (повний / порожній) з мінімальною логікою
        if (creep.memory.delivering && creep.store.getUsedCapacity() === 0) {
            creep.memory.delivering = false;
        } else if (!creep.memory.delivering && creep.store.getFreeCapacity() === 0) {
            creep.memory.delivering = true;
        }

        // --- Фаза 1: Збір (не заповнений) ---
        if (!creep.memory.delivering) {
            // Перехід у кімнату джерела, якщо кріп не там
            if (creep.room.name !== creep.memory.targetRoom) {
                creep.moveTo(new RoomPosition(25, 25, creep.memory.targetRoom), { reusePath: 50 });
                return;
            }

            let target = Game.getObjectById(creep.memory.targetId);
            if (!target) return;

            let rType = creep.memory.resourceType;
            // Якщо тип не задано чітко, беремо перший наявний ресурс
            if (!rType && target.store) {
                rType = Object.keys(target.store).find(r => target.store[r] > 0);
            }

            if (rType && target.store[rType] > 0) {
                if (creep.withdraw(target, rType) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(target, { reusePath: 20 });
                }
            }
        } 
       // --- Фаза 2: Доставка (заповнений) ---
        else {
            // Перехід у домашню кімнату, якщо кріп не там
            if (creep.room.name !== creep.memory.homeRoom) {
                // Використовуємо значно менший reusePath або стандартний шлях без жорсткої точки 25,25
                let exitDir = creep.room.findExitTo(creep.memory.homeRoom);
                let exit = creep.pos.findClosestByPath(exitDir);
                if (exit) {
                    creep.moveTo(exit, { visualizePathStyle: { stroke: '#ffaa00' } });
                } else {
                    creep.moveTo(new RoomPosition(25, 25, creep.memory.homeRoom), { reusePath: 0 });
                }
                return;
            }

            let deliveryTarget = Game.getObjectById(creep.memory.deliveryId);
            if (!deliveryTarget) return;

            let rType = creep.memory.resourceType || Object.keys(creep.store)[0];
            if (rType && creep.store[rType] > 0) {
                if (creep.transfer(deliveryTarget, rType) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(deliveryTarget, { reusePath: 20 });
                }
            }
        }
    }
};

module.exports = roleSherpa;