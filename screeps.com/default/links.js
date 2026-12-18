module.exports = function() {
    // Допоміжна функція, щоб не писати купу однакових if-перевірок
    function processLink(sourceId, targetId, minEnergy = 500) {
        const source = Game.getObjectById(sourceId);
        const target = Game.getObjectById(targetId);

        if (source && target && source.cooldown === 0) {
            if (source.store.getUsedCapacity(RESOURCE_ENERGY) >= minEnergy) {
                source.transferEnergy(target);
            }
        }
    }

    // === SPAWN 1 ===
    const targetS1 = '6ae073e9d452ee82b309d54f';
    processLink('6a1431c777fce14e0c0e72a9', targetS1);
    processLink('6a01e57a532f25f5ab19ec66', targetS1);
    processLink('6a2fa1f5a9c1c077f350c3f7', targetS1);
    processLink('6a44abcc1baa6b38b79a5848', targetS1);

    // === SPAWN 2 ===
    const targetS2 = '6a17638d5d6bdcd5eeb4ca61';
    processLink('6a0c505ae7e8d2a68cdffb4c', targetS2);
    processLink('6a58ff9adb6eed661217b59c', targetS2);
    processLink('6a631a959fd25266357be3ec', targetS2);
    processLink('6b128de5dda6a50fd6e5c069', targetS2);
    processLink('6b1286624ad85ed5640fff60', targetS2);

    // === SPAWN 3 ===
    const targetS3 = '6ae7928f050b682c013cc7e4';
    processLink('6ada33a7f9a09a1cfa20c392', targetS3); // Тут ліміт 800 енергії!
    processLink('6addcee6089ab70b35b20899', targetS3);

    // === SPAWN 4 ===
    const targetS4 = '6a58f2831834efde698d694f';
    processLink('6a1a03a14f03e80f8e25132f', targetS4);
    processLink('6a1ec9cb34a2fbc89c868aba', targetS4);
    processLink('6a2aad18ee0887a45a89d95c', targetS4);

    // === SPAWN 5 ===
    const targetS5 = '6a28f72d0b346572948cf561';
    processLink('6a4a2f2946522b636e1cb472', targetS5);
    processLink('6a34ed6f5d1621514c166b19', targetS5);

    // === SPAWN 6 ===
    const targetS6 = '6a420a4ae4e7cf835ecb98e2';
    const targetS6_1 = '6ae85db53a2e61bdd6f21012';
    processLink('6a422d0e7d65b3c30e6484e2', targetS6);
    processLink('6a47d126c02cb4f8836f60fe', targetS6);
    processLink('6ace8e4ca205011aad8d674e', targetS6,100);
    processLink('6b006de7771e8a79541d0d47', targetS6,100);

    // === SPAWN 7 ===
    const targetS7 = '6a6efc3a6ada3760776043e3';
    const targetS7_1 = '6a6f6bfd3b087e367770b181';
    processLink('6a8712856c26a041aea28e4b', targetS7);
    // processLink('6a6f6bfd3b087e367770b181', targetS7,400);
    processLink('6a7b085848a56fe4b8ff521c', targetS7,400);

     // === SPAWN 8 ===
    const targetS8 = '6a954b8348a56f1bb906a194';
    processLink('6a8c04790411eb2fb33ebbad', targetS8);
    processLink('6a9f16c431ea6e1bf8fa347f', targetS8);
    processLink('6acbac78d44e0b8b470bdd41', targetS8);
    
    // === SPAWN 9 ===
    const targetS9 = '6ab410e400d0166ee859332b';
    processLink('6ab41db062bc762460a4d693', targetS9);
    // processLink('6a9f16c431ea6e1bf8fa347f', targetS8);

    // === SPAWN 10 ===
    const targetS10 = '6aea478dd7372d6b37c74b69';
    processLink('6aec43e64a7cee171a6fb8c4', targetS10);
    processLink('6aea59e54aa2c314f6be2b69', targetS10);

    // === SPAWN 11 ===
    const targetS11 = '6b22322caf851464c650f8f2';
    processLink('6b22294ca86feba2c1566a84', targetS11);
   
    
};