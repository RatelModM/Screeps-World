function getPowerSpawn(room) {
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

function getCachedNuker(room) {
    if (!room) return null;

    if (room.memory.nukerId) {
        const nuker = Game.getObjectById(room.memory.nukerId);
        if (nuker && nuker.structureType === STRUCTURE_NUKER) {
            return nuker;
        }
        delete room.memory.nukerId;
    }

    const nuker = room.find(FIND_MY_STRUCTURES, {
        filter: s => s.structureType === STRUCTURE_NUKER
    })[0];

    if (nuker) {
        room.memory.nukerId = nuker.id;
        return nuker;
    }
    return null;
}

function spawnPowerCreepInRoom(pc, room) {
    if (!pc || !room) return ERR_INVALID_ARGS;
    if (pc.ticksToLive) return OK; // уже заспавнений у кімнаті

    if (pc.spawnCooldownTime && pc.spawnCooldownTime > Date.now()) {
        return ERR_TIRED;
    }

    const ps = getPowerSpawn(room);
    if (!ps) return ERR_NOT_FOUND;

    return pc.spawn(ps);
}

module.exports = {
    spawnPowerCreepInRoom
};