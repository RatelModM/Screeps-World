var roleRemoteMiner = {
    run: function(creep) {
        // =========================================================================
        // 0. ЗАХИСТ ВІД ЗАСТРЯГАННЯ (Anti-Stuck)
        // =========================================================================
       if (!creep.memory._lastPos) {
            creep.memory._lastPos = { x: creep.pos.x, y: creep.pos.y, room: creep.room.name };
            creep.memory._stuckCount = 0;
        }

        let isSamePos = (creep.pos.x === creep.memory._lastPos.x && 
                         creep.pos.y === creep.memory._lastPos.y && 
                         creep.room.name === creep.memory._lastPos.room);

        // Якщо кріп намагався кудись йти, але залишився на тій самій клітинці (і не виконує дію збирання/передачі у цей момент)
        if (isSamePos && creep.fatigue === 0 && !creep.spawning) {
            creep.memory._stuckCount++;
            if (creep.memory._stuckCount >= 5) { // Реагуємо миттєво вже на 1 тік простою
                delete creep.memory._move; // Скидаємо закешований шлях moveTo
                creep.memory._stuckCount = 0;
            }
        } else {
            creep.memory._stuckCount = 0;
            creep.memory._lastPos = { x: creep.pos.x, y: creep.pos.y, room: creep.room.name };
        }

        // 1. Перехід між кімнатами
       if (creep.room.name !== creep.memory.targetRoom) {
            let targetPos = new RoomPosition(25, 25, creep.memory.targetRoom);
            // Зменшуємо reusePath до 2, щоб шлях перераховувався майже щомиті при зіткненні з іншими кріпами
            creep.moveTo(targetPos, { reusePath: 50, range: 20, ignoreCreeps: false });
            return; 
        }

        // 2. КЕШУВАННЯ ID (виконується 1 раз за життя)
        if (creep.memory.containerId === undefined || creep.memory.linkId === undefined) {
            let source = Game.getObjectById(creep.memory.sourceId);
            if (!source) return;

            let container = source.pos.findInRange(FIND_STRUCTURES, 1, {
                filter: (s) => s.structureType === STRUCTURE_CONTAINER
            })[0];
            creep.memory.containerId = container ? container.id : null;

            let link = source.pos.findInRange(FIND_MY_STRUCTURES, 2, {
                filter: (s) => s.structureType === STRUCTURE_LINK
            })[0];
            creep.memory.linkId = link ? link.id : null;
        }

        // Періодична перевірка контейнера
        if (creep.memory.containerId === null && Game.time % 100 === 0) {
            delete creep.memory.containerId;
        }

        // 3. Отримуємо об'єкти
        let source = Game.getObjectById(creep.memory.sourceId);
        if (!source) return;

        let container = creep.memory.containerId ? Game.getObjectById(creep.memory.containerId) : null;
        
        if (creep.memory.containerId && !container) {
            creep.memory.containerId = null;
        }

        // 4. Перевіряємо позицію
        let targetPos = container ? container.pos : source.pos;
        let isAtTarget = container 
            ? creep.pos.isEqualTo(container.pos) 
            : creep.pos.isNearTo(source.pos);

        if (!isAtTarget) {
            // Усередині цільової кімнати ignoreCreeps прибрано, а reusePath зменшено до 5
            creep.moveTo(targetPos, { reusePath: 5, range: container ? 0 : 1 });
            return;
        }

        // =========================================================
        // 5. ОСНОВНА РОБОТА (НА МІСЦІ)
        // =========================================================

        // А. Ремонт контейнера
        if (container && container.hits < container.hitsMax * 0.8 && creep.store[RESOURCE_ENERGY] > 0) {
            creep.repair(container);
            return; 
        }

        // Б. Передача в лінк
        if (creep.memory.linkId && creep.store.getFreeCapacity() === 0) {
            let link = Game.getObjectById(creep.memory.linkId);
            if (link && link.store.getFreeCapacity(RESOURCE_ENERGY) > 0) {
                creep.transfer(link, RESOURCE_ENERGY);
            }
        }

        // В. Видобуток
        creep.harvest(source);
    }
};

module.exports = roleRemoteMiner;