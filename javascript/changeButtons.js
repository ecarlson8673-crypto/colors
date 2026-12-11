// change the type of color returned (rgb, hex, ect)
function rightColorReadOut() {
    hideAllReadOut();
    if (readOutType == "rgb") {
        readOutType = "hsl";
        document.getElementById("hsl").style.display = "";
    } else if (readOutType == "hsl") {
        readOutType = "hex";
        document.getElementById("hex").style.display = "";
    } else if (readOutType == "hex") {
        readOutType = "rgb";
        document.getElementById("rgb").style.display = "";
    }
}

function leftColorReadOut() {
    hideAllReadOut();
    if (readOutType == "rgb") {
        readOutType = "hex";
        document.getElementById("hex").style.display = "";
    } else if (readOutType == "hex") {
        readOutType = "hsl";
        document.getElementById("hsl").style.display = "";
    } else if (readOutType == "hsl") {
        readOutType = "rgb";
        document.getElementById("rgb").style.display = "";
    }
}

function hideAllReadOut() {
    document.getElementById("rgb").style.display = "none";
    document.getElementById("hex").style.display = "none";
    document.getElementById("hsl").style.display = "none";
}