// this checks if the user is holding the mouse down to change the color
document.addEventListener("onmousedown", mouseMove);
function mouseMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    document.getElementById("ex").innerHTML = mouseX + ", " + mouseY;
}