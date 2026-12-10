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
        document.getElementById("pickColor").appendChild(div);
        // increase column
        column++;
    }
    // color elements
    changePicker();
}

function changePicker() {
    const width = 500 / 4;
    const height = 128 / 4;
    let row = 0;
    let column = 0;
    for (let i = 0; i < width * height; i++) {
        // if column at end increase row
        if (column == width) {
            column = 0;
            row++;
        }
        /*let R = row / height * ((1 - (column / width) * (red / 255)) * red) + ((column / width * 255) * (row / height));
        let G = row / height * ((1 - (column / width) * (green / 255)) * green) + ((column / width * 255) * (row / height));
        let B = row / height * ((1 - (column / width) * (blue / 255)) * blue) + ((column / width * 255) * (row / height));*/
        let R = Math.abs((row / height) * (column / width) * (red / 255) * 255) + ((1 - (column / width)) * 255 * (row / height));
        let G = Math.abs((row / height) * (column / width) * (green / 255) * 255) + ((1 - (column / width)) * 255 * (row / height));
        let B = Math.abs((row / height) * (column / width) * (blue / 255) * 255) + ((1 - (column / width)) * 255 * (row / height));
        document.getElementById(`${i}`).style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
        // increase column
        column++;
    }
    changeColor();
}


/*
11:41 AMmustardo1973 in slack
11:41 AMmustardo1973 under apps
11:41 AMmustardo1973 whenever a project gets reviewed and accepted/rejected/sent back poobert sends you a dm about it
*/