

function changeCelebrity(name, image, color, style) {

    // Select the image element
    let celebrityImage = document.getElementById("celebrity-image");

    // Select the celebrity name
    let celebrityName = document.getElementById("celebrity-name");

    // Select the main celebrity box
    let celebrityBox = document.querySelector(".celebrity-box");

    // Update the image
    celebrityImage.src = image;

    // Update the celebrity name
    celebrityName.textContent = name;

    // Update border colour
    celebrityBox.style.borderColor = color;

    // Update border style
    celebrityBox.style.borderStyle = style;

}
