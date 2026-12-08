// display the color options on the rectangle above the slider
{
    // create all the elements in the rectangle
    const width = 500 / 4;
    const height = 128 / 4;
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
    const height = 128 / 4;
    let row = 1;
    let column = 0;
    for (let i = 0; i < width * height; i++) {
        // if column at end increase row
        if (column == width) {
            column = 0;
            row++;
        }
        if (red > green && red > blue) {
            /*let R = row / height * red;
            let G = column / width * (255 - green) * (row / height);
            let B = column / width * (255 - blue) * (row / height);*/
            let R = row / height * red;
            let G = row / height * ((1 - (column / width) * (green / 255)) * green) + ((column / width * 255) * (row / height));
            let B = row / height * ((1 - (column / width) * (blue / 255)) * blue) + ((column / width * 255) * (row / height));
            /*
            Black                Black


            r, g, b              white
            */
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
        } else if (green > red && green > blue) {
            let R = column / width * (255 - red) * (row / height);
            let G = row / height * green;
            let B = column / width * (255 - blue) * (row / height);
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
        } else if (blue > red && blue > green) {
            let R = column / width * (255 - red) * (row / height);
            let G = column / width * (255 - green) * (row / height);
            let B = row / height * blue;
            document.getElementById(`${i}`).style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
        }
        // increase column
        column++;
    }
}