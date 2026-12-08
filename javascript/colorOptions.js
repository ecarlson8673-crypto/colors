// display the color options on the rectangle above the slider
{
    // create all the elements in the rectangle
    const width = 500 / 4;
    const height = 125 / 4;
    let row = 1;
    let column = 0;
    for (let i = 0; i < width * height; i++) {
        // if column at end increase row
        if (column == width) {
            column = 0;
            row++;
        }
        // create element
        let div = document.createElement("div");
        div.classList.add("square");
        div.id = i;
        div.style.backgroundColor = `rgb(${(row / height * (red))}, ${(column / width * (255 - green))}, ${(column / width * (255 - blue))})`;
        document.getElementById("pickColor").appendChild(div);
        // increase column
        column++;
    }

}

function changePicker() {
    const width = 500 / 4;
    const height = Math.ceil(125 / 4);
    let row = 1;
    let column = 0;
    for (let i = 0; i < width * height; i++) {
        // if column at end increase row
        if (column == width) {
            column = 0;
            row++;
        }
        if (red > green && red > blue) {
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${((row / height) * red)}, ${((column / width) * (255 - green - (row / height * 255)))}, ${((column / width) * (255 - blue - (row / height * 255)))})`;
        } else if (green > red && green > blue) {
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${(column / width * (255 - red - (row / height * 255)))}, ${(row / height * green)}, ${(column / width * (255 - blue - (row / height * 255)))})`;
        } else if (blue > red && blue > green) {
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${(column / width * (255 - red - (row / height * 255)))}, ${(column / width * (255 - green - (row / height * 255)))}, ${(row / height * blue)})`;
        }
        // increase column
        column++;
    }
}