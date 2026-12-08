// display the color options on the rectangle above the slider
{
    // create all the elements in the rectangle
    const width = 500;
    const height = 125;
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
    const width = 500;
    const height = 125;
    let row = 1;
    let column = 0;
    for (let i = 0; i < width * height; i++) {
        // if column at end increase row
        if (column == width) {
            column = 0;
            row++;
        }
        if (red > green && red > blue) {
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${(row / height * (red))}, ${(column / width * (255 - green))}, ${(column / width * (255 - blue))})`;
        } else if (green > red && green > blue) {
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${(column / width * (255 - red))}, ${(row / height * (green))}, ${(column / width * (255 - blue))})`;
        } else if (blue > red && blue > green) {
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${(column / width * (255 - red))}, ${(column / width * (255 - green))}, ${(row / height * (blue))})`;
        }
        // increase column
        column++;
    }
    document.getElementById("ex").innerHTML = "Worked";
}

red = 0;
green = 255;
blue = 0;
changePicker();