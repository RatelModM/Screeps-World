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

const roleOperator = {
    run(pc) {
        if (!pc || !pc.ticksToLive || !pc.room) return;

        const homeRoom = pc.memory && pc.memory.homeRoom;
        if (homeRoom && pc.room.name !== homeRoom) {
            pc.moveTo(new RoomPosition(25, 25, homeRoom), { reusePath: 20, range: 20 });
            return;
        }
        
        const room = pc.room;
        const controller = room.controller;

        // 1. Вмикаємо Power у кімнаті, якщо ще не активовано
        if (controller && controller.my && !controller.isPowerEnabled) {
            const res = pc.enableRoom(controller);
            if (res === ERR_NOT_IN_RANGE) {
                pc.moveTo(controller, { reusePath: 15, range: 1 });
            }
            return;
        }

        // 2. Подовження життя біля PowerSpawn (лише коли залишається мало тіків)
        if (pc.memory.renewing) {
            const ps = getCachedPowerSpawn(room);
            if (!ps) {
                delete pc.memory.renewing;
                return;
            }
            const res = pc.renew(ps);
            if (res === ERR_NOT_IN_RANGE) {
                pc.moveTo(ps, { reusePath: 10, range: 1 });
            } else if (res === OK || pc.ticksToLive > 4500) {
                delete pc.memory.renewing;
            }
            return;
        }

        if (pc.ticksToLive < 250) {
            pc.memory.renewing = true;
            return;
        }

        // 3. Генерація ops, коли здібність доступна і є місце в інвентарі
        const genPower = pc.powers[PWR_GENERATE_OPS];
        if (genPower && genPower.cooldown === 0 && pc.store.getFreeCapacity() > 0) {
            pc.usePower(PWR_GENERATE_OPS);
        }

        // 4. Буст місткості Storage (лише коли мало місця, немає ефекту і вистачає ops)
        const storage = room.storage;
        const storagePower = pc.powers[PWR_OPERATE_STORAGE];
        if (storage && storagePower && storagePower.cooldown === 0) {
            const hasEffect = storage.effects && storage.effects.some(e => e.effect === PWR_OPERATE_STORAGE);
            const freeSpace = storage.store.getFreeCapacity();
            const opsAmount = pc.store[RESOURCE_OPS] || 0;

            if (!hasEffect && freeSpace < 50000 && opsAmount >= 100) {
                if (pc.pos.inRangeTo(storage, 3)) {
                    pc.usePower(PWR_OPERATE_STORAGE, storage);
                } else {
                    pc.moveTo(storage, { reusePath: 15, range: 3 });
                }
                return;
            }
        }

        // 5. Скидання зайвих ops у Storage або Terminal (якщо інвентар майже повний)
        const opsAmount = pc.store[RESOURCE_OPS] || 0;
        if (opsAmount > 100) {
            const target = room.storage || room.terminal;
            if (target) {
                const res = pc.transfer(target, RESOURCE_OPS, opsAmount - 50);
                if (res === ERR_NOT_IN_RANGE) {
                    pc.moveTo(target, { reusePath: 15, range: 1 });
                }
                return;
            }
        }

        // 6. Парковка строго за точкою з пам'яті кріпа (pc.memory.parkPos)
        const park = pc.memory && pc.memory.parkPos;
        if (park && park.roomName && typeof park.x === 'number' && typeof park.y === 'number') {
            const parkPos = new RoomPosition(park.x, park.y, park.roomName);
            if (!pc.pos.isEqualTo(parkPos)) {
                pc.moveTo(parkPos, { reusePath: 20, range: 0 });
            }
        }
    }
};

module.exports = roleOperator;