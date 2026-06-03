// const path = require('node:path');
const path = require('path')
const fs = require('fs').promises
const { worker_threads, Worker } = require('node:worker_threads');


function runWorker(imgPath, imgName) {
    return new Promise((resolve, reject) => {
        const worker = new Worker(path.join(__dirname, 'worker.js'), {
            workerData: { imgPath, imgName },
        });
        worker.on('message', resolve);
        worker.once('error', reject);
        worker.once('exit', (code) => {
            if (code !== 0)
                reject(new Error(`Worker stopped with exit code ${code}`));
        });
    });
}
async function main() {

    let input_dir = path.join(__dirname, 'input-images')

    let files = await fs.readdir(input_dir)
    const imageFiles = files.filter(file =>
        /\.(jpg|jpeg|png|webp)$/i.test(file)
    );

    const startTime = Date.now()

    const imagePromises = imageFiles.map(async(file)=>{
        const filePath = path.join(__dirname, 'input-images', file)
        let data = await runWorker(filePath, file)
        return;
    })

    await Promise.all(imagePromises)

    const totalTime = Date.now() - startTime
    console.log("=".repeat(30))
    console.log('Multithreading processing:')
    console.log("=".repeat(30))
    console.log(`Total time: ${totalTime}ms (${(totalTime/1000).toFixed(2)}s)`)
    console.log(`Average time per image: ${(totalTime/imageFiles.length).toFixed(0)}ms `)
    console.log('='.repeat(30))
}


main()