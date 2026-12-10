const r = require("raylib");

const window = () => {
    const setup = {
        screen: { WIDTH: 1000, HEIGHT: 800 },
        log: r.LOG_NONE,
        fps: 60,
        title: "SURVIVE",
    };

    return {
        setup,
    };
};

const getAssets = () => {
    const manInRest = r.LoadTexture("./assets/man.png");
    const runningMan = r.LoadTexture("./assets/runningMan.png");

    runningMan.width = 85;
    runningMan.height = 136;

    return { manInRest, runningMan }
}



module.exports = {
    window,
    getAssets
};