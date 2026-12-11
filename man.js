const getManDetails = (man, { WIDTH: screenWidth, HEIGHT: screenHeight }) => {

    return {
        x: screenWidth / 2 - man.width / 2,
        y: screenHeight / 2 - man.height / 2,
        width: man.width,
        height: man.height,
        velocity: { up: 0, down: 0, right: 0, left: 0 },
        intialVelocity: {
            up: 0.1 * 60 * 60,
            down: 0.1 * 60 * 60,
            right: 0.1 * 60 * 60,
            left: 0.1 * 60 * 60
        }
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
    man.x = Math.max(0, man.x - man.velocity.left * dt)

    man.velocity.left -= sf.left * dt

    if (man.velocity.left < 0) {
        man.velocity.left = 0
    }
}

const moveManRight = (man, sf, dt) => {
    man.x = Math.min(1000 - man.width, man.x + man.velocity.right * dt)

    man.velocity.right -= sf.right * dt

    if (man.velocity.right < 0) {
        man.velocity.right = 0
    }
}

const moveManUp = (man, sf, dt) => {
    man.y = Math.max(0, man.y - man.velocity.up * dt)

    man.velocity.up -= sf.up * dt

    if (man.velocity.up < 0) {
        man.velocity.up = 0
    }
}

const moveManDown = (man, sf, dt) => {
    man.y = Math.min(800 - man.height, man.y + man.velocity.down * dt)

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

const hasManStopped = ({ up, down, left, right }) => {
    return up < 360 && down < 360 && left < 360 && right < 360;
}

const getSource = (left, texture) => {

    const defaultSource = { x: 0, y: 0, width: texture.width, height: texture.height }

    if (left) {
        return { ...defaultSource, width: -texture.width };
    }

    return defaultSource;
}

function animateMan(keyDowns, world, manCollection, manDetails) {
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
        world.manToDraw.textureIndex = simulateRunning(world.manToDraw.textureIndex, world.frameCount);

        if (left || right) {
            world.manToDraw.source = getSource(left, manCollection[world.manToDraw.textureIndex]);
        }
    }

    world.manToDraw.textureIndex = hasManStopped(manDetails.velocity) ? 0 : world.manToDraw.textureIndex;
}

function simulateRunning(textureIndex, frameCount) {

    if (frameCount % 6 === 0) {
        if (textureIndex === 0) {
            return 1;
        }
        else if (textureIndex === 1) {
            return 2;
        }
        else if (textureIndex === 2) {
            return 0;
        }
    }
    return textureIndex;
}

module.exports = {
    getManDetails,
    moveManLeft,
    animateMan,
    moveMan,
    simulateRunning,
}
