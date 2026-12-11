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
    const runningMan2 = r.LoadTexture("./assets/runningMan2.png")

    runningMan.width = 85;
    runningMan.height = 136;

    runningMan2.width = 85;
    runningMan2.height = 136;

    return { manInRest, runningMan, runningMan2 };
}



module.exports = {
    window,
    getAssets
};