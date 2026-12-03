function getPixel(imageData, x, y)
{
    const index = (y * imageData.width + x) * 4;

    return {
        r: imageData.data[index],
        g: imageData.data[index + 1],
        b: imageData.data[index + 2],
        a: imageData.data[index + 3]
    };
}

function brightnessToASCII(brightness)
{
    const characters = " ..''``^^\"\",,:;;!!iiIIllttffrrxxnnvvccuuooOO00QQCCJJYYXXzzwwmmqqppddbbkkhhAAaassSSZZ##%%&&@@";

    const index = Math.floor(
        brightness / 256 * characters.length
    );

    return characters[index];
}

function imageToAscii(file)
{
    return new Promise((resolve, reject) =>
    {
        const asciiImage = [];
        const image = new Image();

        image.onload = () =>
        {
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");

            canvas.width = 128;
            canvas.height = Math.floor(
                image.height / image.width * canvas.width * 0.5
            );

            context.drawImage(
                image,
                0,
                0,
                canvas.width,
                canvas.height
            );

            const imageData = context.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );

            // Iterate through rows first
            for (let y = 0; y < canvas.height; ++y)
            {
                let line = "";

                for (let x = 0; x < canvas.width; ++x)
                {
                    const pixel = getPixel(imageData, x, y);

                    let bright =
                        0.299 * pixel.r +
                        0.587 * pixel.g +
                        0.114 * pixel.b;

                    if (pixel.a <= 0.1) bright = 0.0;
                    line += brightnessToASCII(bright);
                }

                asciiImage.push(line);
            }

            resolve(asciiImage);
        };

        image.onerror = () =>
        {
            reject(new Error("Failed to load image: " + file));
        };

        image.src = file;
    });
}

async function renderAsciiOnCanvas(canvas, file)
{
    const asciiImage = await imageToAscii(file);
    const context = canvas.getContext("2d");

    const fontSize = 2;
    const lineHeight = 4;

    canvas.width = asciiImage[0].length * fontSize;
    canvas.height = asciiImage.length * lineHeight;

    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.font = `${fontSize}px monospace`;
    context.fillStyle = "#39FF78";
    context.textBaseline = "top";

    for (let y = 0; y < asciiImage.length; ++y)
    {
        context.fillText(
            asciiImage[y],
            0,
            y * lineHeight
        );
    }
}
