const { Jimp } = require("jimp");
const path = require('path');
const { parentPort, workerData } = require("worker_threads");
const fs = require('fs').promises

const output_dir = path.join(__dirname, 'multi-threaded-output')

async function processImage() {

    const { imgPath, imgName } = workerData

    const outputSubDirPath = await path.join(output_dir, imgName.split('.')[0])
    fs.mkdir(outputSubDirPath, { recursive: true })
    const image = await Jimp.read(imgPath);

    const tasks = [
        {
            name: 'thumbnail',
            operation: async () => {
                const cloned = image.clone();
                cloned.resize({ w: 150, h: 150 })
                await cloned.write(path.join(outputSubDirPath, 'thumbnail.jpg'))
            }
        },
        {
            name: 'small',
            operation: async () => {
                const cloned = image.clone();
                cloned.resize({ w: 300, h: 300 })
                await cloned.write(path.join(outputSubDirPath, 'small.jpg'))
            }
        },
        {
            name: 'medium',
            operation: async () => {
                const cloned = image.clone();
                cloned.resize({ w: 600, h: 600 })
                await cloned.write(path.join(outputSubDirPath, 'medium.jpg'))
            }
        },
        {
            name: 'large',
            operation: async () => {
                const cloned = image.clone();
                cloned.resize({ w: 1200, h: 1200 })
                await cloned.write(path.join(outputSubDirPath, 'large.jpg'))
            }
        },
        {
            name: 'greyScale',
            operation: async () => {
                const cloned = image.clone();
                cloned.greyscale()
                await cloned.write(path.join(outputSubDirPath, 'greyScale.jpg'))
            }
        },
        {
            name: 'blur',
            operation: async () => {
                const cloned = image.clone();
                const w = Math.round(image.bitmap.width / 8);
                cloned.resize({ w });
                cloned.blur(1);
                cloned.resize({ w: image.bitmap.width, h: image.bitmap.height });
                await cloned.write(path.join(outputSubDirPath, 'blur.jpg'))
            }
        },
    ]

    // for (let i of tasks) {
    //     await i.operation()
    // }

    await Promise.all(tasks.map(t => t.operation()));

    parentPort.postMessage({
        success: true,
        fileName: imgName
    })


}

processImage()