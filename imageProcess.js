const { Jimp } = require("jimp");
const path = require('path')
const fs = require('fs').promises

const output_dir = path.join(__dirname, 'normal-output')

async function processImage(imgPath, imgName) {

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
                cloned.blur(5)
                await cloned.write(path.join(outputSubDirPath, 'blur.jpg'))
            }
        },
    ]

    for (let i of tasks) {
        await i.operation()
    }


}

async function main() {

    let input_dir = path.join(__dirname, 'input-images')

    let files = await fs.readdir(input_dir)
    const imageFiles = files.filter(file =>
        /\.(jpg|jpeg|png|webp)$/i.test(file)
    );

    for (let i = 0; i < imageFiles.length; i++) {
        const file = imageFiles[i]
        const filePath = path.join(__dirname, 'input-images', file)
        await processImage(filePath, file)
    }

}

main()