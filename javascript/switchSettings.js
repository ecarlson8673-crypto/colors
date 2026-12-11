// code for buttons here
function switchColorPicker() {
    if (currentColorPicker == "fade") {
        currentColorPicker = "slider";
        // hide
        document.getElementById("colorRange").style.display = "none";
        document.getElementById("pickColor").style.display = "none";
        document.getElementById("currentColor").style.display = "none";
        // show
        document.getElementById("sliderR").style.display = "";
        document.getElementById("sliderG").style.display = "";
        document.getElementById("sliderB").style.display = "";
    } else {
        currentColorPicker = "fade";
        // show
        document.getElementById("colorRange").style.display = "";
        document.getElementById("pickColor").style.display = "";
        document.getElementById("currentColor").style.display = "";
        // hide
        document.getElementById("sliderR").style.display = "none";
        document.getElementById("sliderG").style.display = "none";
        document.getElementById("sliderB").style.display = "none";
    }
}