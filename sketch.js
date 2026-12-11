const r = require("raylib");
const c = require("./config.js")
const m = require("./man.js");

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

    const { manInRest, runningMan, runningMan2 } = c.getAssets();
    const manDetails = m.getManDetails(manInRest, screen);

    const manCollection = [manInRest, runningMan2, runningMan]

    let manToDraw = {
        textureIndex: 0,
        source: {
            x: 0,
            y: 0,
            width: manInRest.width,
            height: manInRest.height,
        }
    };

    let frameCount = 0

    const staticFriction = {
        up: 0.2 * 60 * 60,
        down: 0.2 * 60 * 60,
        right: 0.2 * 60 * 60,
        left: 0.2 * 60 * 60
    }

    return { BGColor, manToDraw, manCollection, manInRest, runningMan, manDetails, staticFriction, frameCount };
}

function update(world) {
    const { manDetails, staticFriction, manCollection } = world;
    const dt = r.GetFrameTime();

    const keyDowns = {
        up: r.IsKeyDown(r.KEY_UP) || r.IsKeyDown(r.KEY_W),
        down: r.IsKeyDown(r.KEY_DOWN) || r.IsKeyDown(r.KEY_S),
        left: r.IsKeyDown(r.KEY_LEFT) || r.IsKeyDown(r.KEY_A),
        right: r.IsKeyDown(r.KEY_RIGHT) || r.IsKeyDown(r.KEY_D)
    }

    m.animateMan(keyDowns, world, manCollection, manDetails);
    m.moveMan(manDetails, staticFriction, dt);

    world.frameCount++;
}

function draw(world) {
    const { BGColor, manToDraw, manDetails, manCollection } = world;

    const { textureIndex, source } = manToDraw;

    r.BeginDrawing();

    r.ClearBackground(BGColor);

    r.DrawTextureRec(manCollection[textureIndex], source, manDetails, r.WHITE)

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