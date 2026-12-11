// change the type of color returned (rgb, hex, ect)
function rightColorReadOut() {
    hideAllReadOut();
    if (type == "rgb") {
        type = "hex";
        document.getElementById("hex").style.display = "";
    } else if (type == "hex") {
        type = "rgb";
        document.getElementById("rgb").style.display = "";
    }
}

function leftColorReadOut() {
    hideAllReadOut();
    if (type == "rgb") {
        type = "hex";
        document.getElementById("hex").style.display = "";
    } else if (type == "hex") {
        type = "rgb";
        document.getElementById("rgb").style.display = "";
    }
}

function hideAllReadOut() {
    document.getElementById("rgb").style.display = "none";
    document.getElementById("hex").style.display = "none";
}