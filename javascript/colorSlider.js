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
    let R = Math.round(red - offsetR) > 255 ? 255 : Math.round(red - offsetR);
    let G = Math.round(green - offsetG) > 255 ? 255 : Math.round(green - offsetG);
    let B = Math.round(blue - offsetB) > 255 ? 255 : Math.round(blue - offsetB);
    if (readOutType == "rgb") {
        // update the value of the color rgb
        document.getElementById("redAmountRGB").innerHTML = R;
        document.getElementById("greenAmountRGB").innerHTML = G;
        document.getElementById("blueAmountRGB").innerHTML = B;
    } else if (readOutType == "hex") {
        // display the value of the color hex
        document.getElementById("redAmountHEX").innerHTML = R.toString(16);
        document.getElementById("greenAmountHEX").innerHTML = G.toString(16);
        document.getElementById("blueAmountHEX").innerHTML = B.toString(16);
    } else if (readOutType == "hsl") {
        // convert to hsl
        let max = 0;
        let min = 0;
        R = R / 255;
        G = G / 255;
        B = B / 255;
        let maxColor = "R";
        if (R >= G && R >= B) {
            max = R;
            maxColor = "R";
        } else if (G >= R && G >= B) {
            max = G;
            maxColor = "G";
        } else if (B >= R && B >= G) {
            max = B;
            maxColor = "B";
        }
        if (R <= G && R <= B) {
            min = R;
        } else if (G <= R && G <= B) {
            min = G;
        } else if (B <= R && B <= G) {
            min = B;
        }
        let difference = max - min;
        // find the hue
        let hue = 0;
        if (difference != 0) {
            if (maxColor == "R") {
                hue = 60 * (((G - B) / difference) % 6);
            } else if (maxColor == "G") {
                hue = 60 * ((B - R) / (difference + 2));
            } else if (maxColor == "B") {
                hue = 60 * ((R - G) / (difference + 4));
            }
        }
        while (hue < 0) {
            hue += 360;
        }
        // find the lightness
        let lightness = (max + min) / 2;
        // find the saturation
        let saturation = 0;
        if (difference != 0) {
            saturation = difference / (1 - Math.abs(2 * lightness - 1));
        }
        // turn to percent
        lightness *= 100;
        saturation *= 100;
        // update read out
        document.getElementById("hue").innerHTML = Math.round(hue);
        document.getElementById("saturation").innerHTML = Math.round(saturation);
        document.getElementById("lightness").innerHTML = Math.round(lightness);
    }
}