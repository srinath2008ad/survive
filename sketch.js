const r = require("raylib");
const c = require("./config.js")

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const { setup } = c.config();
    const { screen, fps, log, title } = setup;

    r.SetTraceLogLevel(log);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, title);
    r.SetTargetFPS(fps);

    const BGColor = r.WHITE;

    return { BGColor };
}

function update() {
    // change the state
}

function draw(world) {
    const { BGColor } = world;

    r.BeginDrawing();

    r.ClearBackground(BGColor);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};