{
    // start the circle for picking the color from the options in the lower left corner
    let leftBound = document.getElementById("pickColor").getBoundingClientRect().left;
    let bottomBound = document.getElementById("pickColor").getBoundingClientRect().bottom;
    document.getElementById("currentColor").style.left = `${leftBound}px`;
    document.getElementById("currentColor").style.bottom = `${bottomBound}px`;
    
}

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
    let leftBound = document.getElementById("pickColor").getBoundingClientRect().left;
    let topBound = document.getElementById("pickColor").getBoundingClientRect().top;
    let width = document.getElementById("pickColor").getBoundingClientRect().width;
    let height = document.getElementById("pickColor").getBoundingClientRect().height;
    if (mouseX > leftBound && mouseX < width + leftBound && mouseY > topBound && mouseY < height + topBound) {
        moveCurrentColor = true;
    }
}

// check if the mouse has been released
document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    mouseIsDown = false;
    moveCurrentColor = false;
}

// check if mouse is down to change color
setInterval(changeColor, 10);
function changeColor() {
    let leftBound = document.getElementById("pickColor").getBoundingClientRect().left;
    let topBound = document.getElementById("pickColor").getBoundingClientRect().top;
    let width = document.getElementById("pickColor").getBoundingClientRect().width;
    let height = document.getElementById("pickColor").getBoundingClientRect().height;
    let currentColorX = document.getElementById("currentColor").getBoundingClientRect().left;
    let currentColorY = document.getElementById("currentColor").getBoundingClientRect().top;
    if (mouseIsDown == true && moveCurrentColor == true) {
        // check if mouse if over the picker
        if (mouseX > leftBound && mouseX < width + leftBound) {
            document.getElementById("currentColor").style.left = `${mouseX - 5}px`;
        }
        if (mouseY > topBound && mouseY < height + topBound) {
            document.getElementById("currentColor").style.top = `${mouseY - 5}px`;
        }
    }
    // change the color displayed
    let left = (currentColorX + 5 - leftBound) / width;
    let top = (currentColorY + 5 - topBound) / height;
    let R = Math.abs(top * (1 - left) * (red / 255) * 255) + (left * 255 * top);
    let G = Math.abs(top * (1 - left) * (green / 255) * 255) + (left * 255 * top);
    let B = Math.abs(top * (1 - left) * (blue / 255) * 255) + (left * 255 * top);
    offsetR = red - R;
    offsetG = green - G;
    offsetB = blue - B;
    document.getElementById("ex").innerHTML = Math.round(B) + " " + Math.round(G) + " " + Math.round(B);
    updateExample();
}