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
    // update vaiables that store the value of the color
    document.getElementById("redAmount").innerHTML = Math.round(red - offsetR);
    document.getElementById("greenAmount").innerHTML = Math.round(green - offsetG);
    document.getElementById("blueAmount").innerHTML = Math.round(blue - offsetB);
    // update example
    let R = Math.round(red - offsetR);
    let G = Math.round(green - offsetG);
    let B = Math.round(blue - offsetB);
    document.getElementById("displayColor").style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
}