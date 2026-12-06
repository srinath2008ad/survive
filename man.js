const r = require("raylib");

const getManDetails = (man, { WIDTH: screenWidth, HEIGHT: screenHeight }) => {

    return {
        x: screenWidth / 2 - man.width / 2,
        y: screenHeight / 2 - man.height / 2,
        width: man.width,
        height: man.height
    }
}

module.exports = {
    getManDetails
}