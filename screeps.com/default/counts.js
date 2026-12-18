module.exports = function() {
    // Ініціалізуємо всі масиви порожніми
    const counts = {
        harvesters: [], 
        upgraderS1: [], upgraderS2: [], upgraderS3: [], upgraderS4: [], upgraderS5: [], upgraderS6: [],upgraderS7: [],upgraderS8: [],upgraderS9: [],upgraderS10: [],upgraderS11: [],
        builders: [], builders2: [], builders3: [], builders4: [],
        defenderS1_1: [], defenderS2_1: [], defenderS2_2: [], defenderS3_1: [], defenderS3_2: [], defenderS4_1: [], defenderS5_1: [], defenderS6_1: [], defenderS7_1: [], 
        miner: [], minersOnSource: [],
        minerS2_1: [], minerS2_2: [], minerS3_1: [], minerS3_2: [], minerS5_1: [], minerS5_2: [], minerS6_1: [], minerS6_2: [], minerS7_1: [], minerS7_2: [],minerS8_1: [], minerS8_2: [],minerS9_1: [], minerS9_2: [],minerS10_1: [], minerS10_2: [],minerS11_1: [],
        haulerS1: [], haulerS2: [], haulerS3: [], haulerS4: [], haulerS5: [], haulerS6: [],haulerS7: [],haulerS8: [],haulerS9: [],haulerS10: [],haulerS11: [],
        remoteBuilderS1: [], remoteBuilderS2: [],
        reservers1_1: [], reservers2_1: [], reservers2_2: [], reservers3_1: [], reservers4_1: [],reservers4_2: [], reservers5_1: [],reservers6_1: [],
        Sherpa3 : [],  Sherpa7 : [], 
        remoteMiners1_1: [], remoteMiners1_2: [], remoteMiners2_1: [], remoteMiners2_2: [], remoteMiners2_3: [], remoteMiners2_4: [],
        remoteMiners3_1: [], remoteMiners3_2: [], remoteMiners4_3: [], remoteMiners4_4: [], remoteMiners4_1: [], remoteMiners4_2: [], remoteMiners5_1: [],remoteMiners6_1: [],remoteMiners6_2: [],
        remoteMinerHauler2_1: [], remoteMinerHauler3_1: [], remoteMinerHauler4_1: [], remoteMinerHauler4_2: [],remoteMinerHauler6: [],remoteMinerHauler9: [],
        MineralMiner_1: [], MineralMiner_2: [], MineralMiner_3: [], MineralMiner_4: [], MineralMiner_5: [], MineralMiner_6: [],MineralMiner_7: [],MineralMiner_8: [],MineralMiner_9: [],MineralMiner_10: [],MineralMiner_11: [],
        remoteHaulers1_1: [], remoteHaulers2_1: [], remoteHaulers2_2: [], remoteHaulers3_1: [], remoteHaulers4_1: [], remoteHaulers5_1: [], remoteHaulers6_1: [],remoteHaulers7: [],
        LinkerStorage1: [], LinkerStorage2: [], LinkerStorage3: [], LinkerStorage4: [], LinkerStorage5: [], LinkerStorage6: [], LinkerStorage7: [],LinkerStorage8: [],LinkerStorage9: [],LinkerStorage9: [],LinkerStorage10: [],LinkerStorage11: [],
        Claimer: [],
        towers: []
    };

    // ОДИН цикл для перебору всіх кріпів (Замість 60+ важких фільтрів)
    for (const name in Game.creeps) {
        const creep = Game.creeps[name];
        const mem = creep.memory;

        switch (mem.role) {
            case 'harvester':
                if (mem.targetRoom === "W29S22") counts.harvesters.push(creep);
                
                break;

            case 'upgrader':
                if (mem.targetRoom === "W29S28"&& (creep.spawning || creep.ticksToLive > 135)) { counts.upgraderS1.push(creep);}
                else if (mem.targetRoom === "W27S29" && (creep.spawning || creep.ticksToLive > 80)) { counts.upgraderS2.push(creep);}
                else if (mem.targetRoom === "W29S26" && (creep.spawning || creep.ticksToLive > 80)) { counts.upgraderS3.push(creep);}
                else if (mem.targetRoom === "W29S27" && (creep.spawning || creep.ticksToLive > 80)) { counts.upgraderS4.push(creep);}
                else if (mem.targetRoom === "W28S29" && (creep.spawning || creep.ticksToLive > 80)) { counts.upgraderS5.push(creep);}
                else if (mem.targetRoom === "W27S28" && (creep.spawning || creep.ticksToLive > 80)) { counts.upgraderS6.push(creep);}
                else if (mem.targetRoom === "W28S26" && (creep.spawning || creep.ticksToLive > 80)) { counts.upgraderS7.push(creep);}
                else if (mem.targetRoom === "W28S27" && (creep.spawning || creep.ticksToLive > 80)) { counts.upgraderS8.push(creep);}
                // else if (mem.targetRoom === "W23S29") counts.upgraderS9.push(creep);
                else if (mem.targetRoom === "W23S29" && (creep.spawning || creep.ticksToLive > 150)) {counts.upgraderS9.push(creep);}
                else if (mem.targetRoom === "W28S28" && (creep.spawning || creep.ticksToLive > 150)) {counts.upgraderS10.push(creep);}
                else if (mem.targetRoom === "W29S22" && (creep.spawning || creep.ticksToLive > 150)) {counts.upgraderS11.push(creep);}
                break;

            case 'builder':
                if (mem.targetRoom === "W29S28") counts.builders.push(creep);
                else if (mem.targetRoom === "W27S29") counts.builders2.push(creep);
                else if (mem.targetRoom === "W28S26") counts.builders3.push(creep);
                else if (mem.targetRoom === "W28S26") counts.builders4.push(creep);
                break;

            case 'defender':
                if (mem.targetRoom === "W28S28") counts.defenderS1_1.push(creep);
                
                else if (mem.targetRoom === "W26S29"&& (creep.spawning || creep.ticksToLive > 200)) { counts.defenderS2_2.push(creep);}
                else if (mem.targetRoom === "W29S22"&& (creep.spawning || creep.ticksToLive > 370)) {  counts.defenderS3_1.push(creep);}
                
                else if (mem.targetRoom === "W28S27") counts.defenderS4_1.push(creep);
                else if (mem.targetRoom === "W29S29") counts.defenderS5_1.push(creep);
                else if (mem.targetRoom === "W29S26") counts.defenderS7_1.push(creep);
                else if (mem.targetRoom === "W27S27") counts.defenderS6_1.push(creep);
                break;

            case 'sicario':
                
                if (mem.targetRoom === "W23S29" && (creep.spawning || creep.ticksToLive > 300)) {  counts.defenderS2_1.push(creep);}
                else if (mem.targetRoom === "W24S29") counts.defenderS3_2.push(creep);
                
                break;

            case 'miner':
                counts.miner.push(creep);
                if (mem.targetSourceId === '55db3116efa8e3fe66e047c9') counts.minersOnSource.push(creep);
                break;

            case 'remoteMiner':
                // Група minerS
                if (mem.sourceId === '55db3155efa8e3fe66e04958'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS2_1.push(creep);}
                else if (mem.sourceId === '55db3155efa8e3fe66e04957'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS2_2.push(creep);}
                else if (mem.sourceId === '55db3115efa8e3fe66e047c1'&& (creep.spawning || creep.ticksToLive > 60)) {  counts.minerS3_1.push(creep);}
                else if (mem.sourceId === '55db3115efa8e3fe66e047c3'&& (creep.spawning || creep.ticksToLive > 90)) {  counts.minerS3_2.push(creep);}
                else if (mem.sourceId === '55db3134efa8e3fe66e04897'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS5_1.push(creep);}
                else if (mem.sourceId === '55db3134efa8e3fe66e04898'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS5_2.push(creep);}
                else if (mem.sourceId === '55db3155efa8e3fe66e04953'&& (creep.spawning || creep.ticksToLive > 100)) {  counts.minerS6_1.push(creep);}
                else if (mem.sourceId === '55db3155efa8e3fe66e04955'&& (creep.spawning || creep.ticksToLive > 100)) {  counts.minerS6_2.push(creep);}
                else if (mem.sourceId === '55db3132efa8e3fe66e0488a'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS7_1.push(creep);}
                else if (mem.sourceId === '55db3132efa8e3fe66e0488c'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS7_2.push(creep);}
                else if (mem.sourceId === '55db3133efa8e3fe66e04890'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS8_1.push(creep);}
                else if (mem.sourceId === '55db3133efa8e3fe66e0488e'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS8_2.push(creep);}
                else if (mem.sourceId === '55db31c9efa8e3fe66e04d8e'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS9_1.push(creep);}
                else if (mem.sourceId === '55db31c9efa8e3fe66e04d90'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS9_2.push(creep);}
                else if (mem.sourceId === '55db3133efa8e3fe66e04892'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS10_1.push(creep);}
                else if (mem.sourceId === '55db3133efa8e3fe66e04894'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS10_2.push(creep);}
                else if (mem.sourceId === '55db3113efa8e3fe66e047b5'&& (creep.spawning || creep.ticksToLive > 50)) {  counts.minerS11_1.push(creep);}
                
                // Група remoteMiners
                if (mem.sourceId === '55db3133efa8e3fe66e04894') counts.remoteMiners1_1.push(creep);
                else if (mem.sourceId === '55db3133efa8e3fe66e04892') counts.remoteMiners1_2.push(creep);
                else if (mem.sourceId === '55db3134efa8e3fe66e04897') counts.remoteMiners2_1.push(creep);
                else if (mem.sourceId === '55db3134efa8e3fe66e04898') counts.remoteMiners2_2.push(creep);
                else if (mem.sourceId === '55db3178efa8e3fe66e04a7d') counts.remoteMiners2_3.push(creep);
                else if (mem.sourceId === '55db3178efa8e3fe66e04a7e') counts.remoteMiners2_4.push(creep);
                else if (mem.sourceId === '55db3132efa8e3fe66e0488a') counts.remoteMiners3_1.push(creep);
                else if (mem.sourceId === '55db3132efa8e3fe66e0488c') counts.remoteMiners3_2.push(creep);
                else if (mem.sourceId === '55db3133efa8e3fe66e0488e1') counts.remoteMiners4_3.push(creep);
                // else if (mem.sourceId === '55db3115efa8e3fe66e047c1' && (creep.spawning || creep.ticksToLive > 153)) { counts.remoteMiners4_4.push(creep);}
                else if (mem.sourceId === '55db3116efa8e3fe66e047c5') counts.remoteMiners4_1.push(creep);
                else if (mem.sourceId === '55db3116efa8e3fe66e047c6') counts.remoteMiners4_2.push(creep);
                else if (mem.sourceId === '55db3117efa8e3fe66e047cd') counts.remoteMiners5_1.push(creep);
                else if (mem.sourceId === '55db3154efa8e3fe66e04950') counts.remoteMiners6_1.push(creep);
                else if (mem.sourceId === '55db3154efa8e3fe66e04951') counts.remoteMiners6_2.push(creep);
                break;

            case 'hauler':
                if (mem.targetRoom === "W29S28"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS1.push(creep);}
                else if (mem.targetRoom === "W27S29" && (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS2.push(creep);}
                else if (mem.targetRoom === "W29S26"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS3.push(creep);}
                else if (mem.targetRoom === "W29S27"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS4.push(creep);}
                else if (mem.targetRoom === "W28S29"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS5.push(creep);}
                else if (mem.targetRoom === "W27S28"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS6.push(creep);}
                else if (mem.targetRoom === "W28S26"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS7.push(creep);}
                else if (mem.targetRoom === "W28S27"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS8.push(creep);}
                else if (mem.targetRoom === "W23S29"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS9.push(creep);}
                else if (mem.targetRoom === "W28S28"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS10.push(creep);}
                else if (mem.targetRoom === "W29S22"&& (creep.spawning || creep.ticksToLive > 153)) { counts.haulerS11.push(creep);}
                break;

            case 'remoteBuilder':
                if (mem.homeRoom === "W29S28"&& (creep.spawning || creep.ticksToLive > 370)) {  counts.remoteBuilderS1.push(creep);}
                else if (mem.homeRoom === "W27S29"&& (creep.spawning || creep.ticksToLive > 300)) {  counts.remoteBuilderS2.push(creep);}
                break;

            case 'reserver':
                if (mem.targetRoom === 'W28S28') counts.reservers1_1.push(creep);
                else if (mem.targetRoom === 'W23S29') counts.reservers2_1.push(creep);
                else if (mem.targetRoom === 'W26S29') counts.reservers2_2.push(creep);
                else if (mem.targetRoom === 'W24S29') counts.reservers3_1.push(creep);
                else if (mem.targetRoom === 'W28S27') counts.reservers4_1.push(creep);
                else if (mem.targetRoom === 'W29S26') counts.reservers4_2.push(creep);
                else if (mem.targetRoom === 'W29S29') counts.reservers5_1.push(creep);
                else if (mem.targetRoom === 'W27S27') counts.reservers6_1.push(creep);
                break;

            case 'sherpa':
                if (mem.homeRoom === "W29S28") counts.Sherpa3.push(creep);
                else if (mem.homeRoom === "W28S28"&& (creep.spawning || creep.ticksToLive > 75)) { counts.Sherpa7.push(creep);}
                
                
                break;

            case 'remoteMinerHauler':
                if (mem.sourceId === '55db31a7efa8e3fe66e04ccb') counts.remoteMinerHauler2_1.push(creep);
                else if (mem.sourceId === '55db3154efa8e3fe66e0494d') counts.remoteMinerHauler3_1.push(creep);
                else if (mem.sourceId === '55db3115efa8e3fe66e047c3') counts.remoteMinerHauler4_1.push(creep);
                else if (mem.sourceId === '55db3115efa8e3fe66e047c1') counts.remoteMinerHauler4_2.push(creep);
                else if (mem.sourceId === '55db3177efa8e3fe66e04a7a') counts.remoteMinerHauler6.push(creep);
                else if (mem.sourceId === '55db31a7efa8e3fe66e04ccb') counts.remoteMinerHauler9.push(creep);
                
                break;

            case 'mineralMIner':
                if (mem.targetRoom === 'W29S28' && (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_1.push(creep);}
                else if (mem.targetRoom === 'W27S29'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_2.push(creep);}
                else if (mem.targetRoom === 'W29S26'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_3.push(creep);}
                else if (mem.targetRoom === 'W29S27'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_4.push(creep);}
                else if (mem.targetRoom === 'W28S29'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_5.push(creep);}
                else if (mem.targetRoom === 'W27S28'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_6.push(creep);}
                else if (mem.targetRoom === 'W28S26'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_7.push(creep);}
                else if (mem.targetRoom === 'W28S27'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_8.push(creep);}
                else if (mem.targetRoom === 'W23S29'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_9.push(creep);}
                else if (mem.targetRoom === 'W28S28'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_10.push(creep);}
                else if (mem.targetRoom === 'W29S22'&& (creep.spawning || creep.ticksToLive > 70)) { counts.MineralMiner_11.push(creep);}
                break;

            case 'remoteHauler':
                if (mem.targetRoom === 'W28S28' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers1_1.push(creep);}
                else if (mem.targetRoom === 'W27S28' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers2_1.push(creep);}
                else if (mem.targetRoom === 'W26S29' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers2_2.push(creep);}
                else if (mem.targetRoom === 'W27S28' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers3_1.push(creep);}
                else if (mem.targetRoom === 'W28S27' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers4_1.push(creep);}
                else if (mem.targetRoom === 'W29S29' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers5_1.push(creep);}
                else if (mem.targetRoom === 'W27S27' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers6_1.push(creep);}
                else if (mem.targetRoom === 'W28S26' && (creep.spawning || creep.ticksToLive > 70)) { counts.remoteHaulers7.push(creep);}
                break;

            case 'linkerStorage':
                if (mem.linkId === '6ae073e9d452ee82b309d54f'&& (creep.spawning || creep.ticksToLive > 100)) {counts.LinkerStorage1.push(creep);}
                else if (mem.linkId === '6a17638d5d6bdcd5eeb4ca61'&& (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage2.push(creep);}
                else if (mem.linkId === '6ae7928f050b682c013cc7e4'&& (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage3.push(creep);}
                else if (mem.linkId === '6a58f2831834efde698d694f'&& (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage4.push(creep);}
                else if (mem.linkId === '6a28f72d0b346572948cf561'&& (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage5.push(creep);}
                else if (mem.linkId === '6a420a4ae4e7cf835ecb98e2'&& (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage6.push(creep);}
                else if (mem.linkId === '6a6efc3a6ada3760776043e3'&& (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage7.push(creep);}
                else if (mem.linkId === '6a954b8348a56f1bb906a194'&& (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage8.push(creep);}
                else if (mem.linkId === '6ab410e400d0166ee859332b' && (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage9.push(creep);}
                else if (mem.linkId === '6aea478dd7372d6b37c74b69' && (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage10.push(creep);}
                else if (mem.linkId === '6b22322caf851464c650f8f2' && (creep.spawning || creep.ticksToLive > 45)) {counts.LinkerStorage11.push(creep);}
                break;

            case 'claimer':
                counts.Claimer.push(creep);
                break;
        }
    }

    // Рахуємо вежі окремо (по структурах)
    counts.towers = _.filter(Game.structures, s => s.structureType == STRUCTURE_TOWER);

    return counts;
};