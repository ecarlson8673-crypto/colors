// get the value of the slider
document.getElementById("colorRange").oninput = function() {
    // get the value of the slider
    let value = this.value;
    // change the value of the colors accordingly
    if (value <= 255) {
        red = 255;
        green = value;
        blue = 0;
    } else if (value <= 510) {
        red = 510 - value;
        green = 255;
        blue = 0;
    } else if (value <= 765) {
        red = 0;
        green = 255;
        blue = value - 510;
    } else if (value <= 1020) {
        red = 0;
        green = 1020 - value;
        blue = 255;
    } else if (value <= 1275) {
        red = value - 1020;
        green = 0;
        blue = 255;
    } else if (value <= 1530) {
        red = 255;
        green = 0;
        blue = 1530 - value;
    }
    // update picker
    changePicker();
    updateExample();
}

function updateExample() {
    updateText();
    // update example
    let R = Math.round(red - offsetR);
    let G = Math.round(green - offsetG);
    let B = Math.round(blue - offsetB);
    document.getElementById("displayColor").style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
}

// check what type of color is currently being displayed and display correct one
function updateText() {
    if (readOutType == "rgb") {
        // update the value of the color rgb
        document.getElementById("redAmountRGB").innerHTML = Math.round(red - offsetR);
        document.getElementById("greenAmountRGB").innerHTML = Math.round(green - offsetG);
        document.getElementById("blueAmountRGB").innerHTML = Math.round(blue - offsetB);
    } else if (readOutType == "hex") {
        // display the value of the color hex
        /*document.getElementById("redAmountHEX").innerHTML = parseInt(hexString, Math.round(red - offsetR));
        document.getElementById("greenAmountHEX").innerHTML = parseInt(hexString, Math.round(green - offsetG));
        document.getElementById("blueAmountHEX").innerHTML = parseInt(hexString, Math.round(green - offsetG));*/
    }
}