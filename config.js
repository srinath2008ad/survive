const r = require("raylib");

const config = () => {
    const setup = {
        screen: { WIDTH: 700, HEIGHT: 500 },
        log: r.LOG_NONE,
        fps: 60,
        title: "SURVIVE",
    };

    return {
        setup,
    };
};

module.exports = {
    config,
};