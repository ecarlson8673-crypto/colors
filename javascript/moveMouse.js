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
    document.getElementById("ex").innerHTML = leftBound + ", " + topBound;
}