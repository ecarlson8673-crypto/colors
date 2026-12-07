// get the value of the slider
document.getElementById("colorRange").oninput = function() {
    let value = this.value;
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
    }
    document.getElementById("redAmount").innerHTML = red;
    document.getElementById("greenAmount").innerHTML = green;
    document.getElementById("blueAmount").innerHTML = blue;
}