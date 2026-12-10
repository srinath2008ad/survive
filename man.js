const getManDetails = (man, { WIDTH: screenWidth, HEIGHT: screenHeight }) => {

    return {
        x: screenWidth / 2 - man.width / 2,
        y: screenHeight / 2 - man.height / 2,
        width: man.width,
        height: man.height,
        velocity: { up: 0, down: 0, right: 0, left: 0 },
        intialVelocity: { up: 0.1 * 60 * 60, down: 0.1 * 60 * 60, right: 0.1 * 60 * 60, left: 0.1 * 60 * 60 }
    }
}

const startMovingUp = (man) => {
    man.velocity.up = man.intialVelocity.up
}

const startMovingDown = (man) => {
    man.velocity.down = man.intialVelocity.down
}
const startMovingRight = (man) => {
    man.velocity.right = man.intialVelocity.right
}

const startMovingLeft = (man) => {
    man.velocity.left = man.intialVelocity.left
}

const moveManLeft = (man, sf, dt) => {
    man.x -= man.velocity.left * dt
    man.velocity.left -= sf.left * dt

    if (man.velocity.left < 0) {
        man.velocity.left = 0
    }
}

const moveManRight = (man, sf, dt) => {
    man.x += man.velocity.right * dt
    man.velocity.right -= sf.right * dt

    if (man.velocity.right < 0) {
        man.velocity.right = 0
    }
}

const moveManUp = (man, sf, dt) => {
    man.y -= man.velocity.up * dt

    man.velocity.up -= sf.up * dt

    if (man.velocity.up < 0) {
        man.velocity.up = 0
    }
}

const moveManDown = (man, sf, dt) => {
    man.y += man.velocity.down * dt

    man.velocity.down -= sf.down * dt

    if (man.velocity.down < 0) {
        man.velocity.down = 0
    }
}

const moveMan = (manDetails, staticFriction, dt) => {
    moveManUp(manDetails, staticFriction, dt);
    moveManDown(manDetails, staticFriction, dt);
    moveManRight(manDetails, staticFriction, dt);
    moveManLeft(manDetails, staticFriction, dt);
}

const requestAnimation = ({ up, down, left, right }, manToDraw, man) => {
    if (up < 10 && down < 10 && left < 10 && right < 10) {
        return man;
    }
    return manToDraw;
}

function animateMan(keyDowns, world, man, runningMan, manDetails) {
    const { up, down, left, right } = keyDowns

    if (up) {
        startMovingUp(manDetails);
    }
    if (down) {
        startMovingDown(manDetails);
    }
    if (right) {
        startMovingRight(manDetails);
    }
    if (left) {
        startMovingLeft(manDetails);
    }

    if (up || down || right || left) {
        world.manToDraw = simulateRunning(world.manToDraw, man, runningMan, world.frameCount);
    }

    world.manToDraw = requestAnimation(manDetails.velocity, world.manToDraw, man);
}

function simulateRunning(manToDraw, man, runningMan, frameCount) {

    if (frameCount % 7 === 0) {
        if (manToDraw === man) {
            return runningMan;
        }
        else if (manToDraw === runningMan) {
            return man;
        }
    }
    return manToDraw;
}

module.exports = {
    getManDetails,
    moveManLeft,
    animateMan,
    moveMan,
    simulateRunning,
}
