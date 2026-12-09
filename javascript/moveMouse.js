// this checks if the user is holding the mouse down to change the color
document.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
}

// check if the mouse is pressed and color needs to be changed
document.addEventListener("mousedown", mouseDown);
function mouseDown() {
    mouseIsDown = true;
}

// check if the mouse has been released
document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    mouseIsDown = false;
}

// check if mouse is down to change color
setInterval(changeColor, 10);
function changeColor() {
    if (mouseIsDown == true) {
        let leftBound = document.getElementById("pickColor").getBoundingClientRect().left;
        let topBound = document.getElementById("pickColor").getBoundingClientRect().top;
        let width = document.getElementById("pickColor").getBoundingClientRect().width;
        let height = document.getElementById("pickColor").getBoundingClientRect().height;
        // check if mouse if over the picker
        if (mouseX > leftBound && mouseX < width + leftBound && mouseY > topBound && mouseY < height + topBound) {
            document.getElementById("currentColor").style.left = `${mouseX - 4}px`;
            document.getElementById("currentColor").style.top = `${mouseY - 4}px`;
            document.getElementById("ex").innerHTML = "over";
        } else {
            document.getElementById("ex").innerHTML = "not over";
        }
    }
}