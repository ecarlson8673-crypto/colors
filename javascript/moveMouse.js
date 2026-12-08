// this checks if the user is holding the mouse down to change the color
document.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
}

// check if the mouse is pressed and color needs to be changed
document.addEventListener("mousedown", mouseDown);
function mouseDown() {
    let leftBound = document.getElementById("pickColor").getBoundingClientRect().left;
    let topBound = document.getElementById("pickColor").getBoundingClientRect().top;
    let width = document.getElementById("pickColor").getBoundingClientRect().width;
    let height = document.getElementById("pickColor").getBoundingClientRect().height;
    // check if mouse if over the picker
    if (mouseX > leftBound && mouseX < width + leftBound && mouseY > topBound && mouseY < height + topBound) {
        document.getElementById("currentColor").style.left = `${mouseX}px`;
        document.getElementById("currentColor").style.top = `${mouseY}px`;
        document.getElementById("ex").innerHTML = "over";
    } else {
        document.getElementById("ex").innerHTML = "not over";
    }
}