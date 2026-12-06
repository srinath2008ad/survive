const r = require("raylib");
const c = require("./config.js")
const m = require("./man.js")

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const { setup } = c.window();
    const { screen, fps, log, title } = setup;
    const BGColor = r.WHITE;


    r.SetTraceLogLevel(log);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, title);
    r.SetTargetFPS(fps);

    const { man } = c.getAssets();
    const manDetails = m.getManDetails(man, screen);

    return { BGColor, man, manDetails };
}

function update() {
    // change the state
}

function draw(world) {
    const { BGColor, man, manDetails } = world;

    r.BeginDrawing();

    r.ClearBackground(BGColor);

    r.DrawTexture(man, manDetails.x, manDetails.y, r.WHITE);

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