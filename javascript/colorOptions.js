// display the color options on the rectangle above the slider
{
    // create all the elements in the rectangle
    let width = 500;
    let height = 125;
    let row = 1;
    let column = 0;
    for (let i = 0; i < width * height; i++) {
        // if column at end increase row
        if (column == width) {
            column = 1;
            row++;
        }
        // create element
        let div = document.createElement("div");
        div.classList.add("square");
        div.style.backgroundColor = `rgb(${(red - (row / height * 255)) / (row / height)}, ${((column / width * 255) - green) / (column / width)}, ${((column / width * 255) - blue) / (column / width)})`;
        document.getElementById("pickColor").appendChild(div);
        // increase column
        column++;
    }
}