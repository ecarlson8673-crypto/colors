// get the value of the slider
document.getElementById("colorRange").oninput = function() {
    // get the value of the slider
    let value = this.value;
    // change the value of the colors accordingly
    if (value <= 255) {
        hiddenRed = 255;
        hiddenGreen = value;
        hiddenBlue = 0;
    } else if (value <= 510) {
        hiddenRed = 510 - value;
        hiddenGreen = 255;
        hiddenBlue = 0;
    } else if (value <= 765) {
        hiddenRed = 0;
        hiddenGreen = 255;
        hiddenBlue = value - 510;
    } else if (value <= 1020) {
        hiddenRed = 0;
        hiddenGreen = 1020 - value;
        hiddenBlue = 255;
    } else if (value <= 1275) {
        hiddenRed = value - 1020;
        hiddenGreen = 0;
        hiddenBlue = 255;
    } else if (value <= 1530) {
        hiddenRed = 255;
        hiddenGreen = 0;
        hiddenBlue = 1530 - value;
    }
    // update vaiables that store the value of the color
    document.getElementById("redAmount").innerHTML = red;
    document.getElementById("greenAmount").innerHTML = green;
    document.getElementById("blueAmount").innerHTML = blue;
    // update picker and update example
    changePicker();
}