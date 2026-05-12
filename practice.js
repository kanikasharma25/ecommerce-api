const fs = require('fs').promises

function manipulateFile() {
    function createFile() {
        let createFile = fs.writeFile('file.txt', "change...")

        // const data1 = fs.writeFile('file1.txt', "change 1...", (err, suc) => {
        //     if (err) {
        //         console.log("error in writing content to file", err)
        //     }
        //     console.log("file1.txt writing done")
        // })

        fs.appendFile('file.txt', "\nchange 2...")

        console.log("file data writing done")
    }

    async function readFile() {


        // const data2 = fs.readFile('file.txt','utf-8',(err,data)=>{
        //     if(err){
        //         console.log("error in reading content from file", err)
        //     }
        //     console.log("content of file =====>>>>", data)
        // })
        // console.log(data2,"--------file1----------")


        // const data1 = fs.readFileSync('file1.txt','utf-8',(err,data)=>{
        //     if(err){
        //         console.log("error in reading content from file", err)
        //     }
        //     console.log("content of file2 =====>>>>", data)
        // })
        // console.log(data1,"--------file2----------")

        const promise1 = fs.readFile('file.txt', 'utf-8')
        const promise2 = fs.readFile('file1.txt', 'utf-8')
        const [fileData1, fileData2] = await Promise.all([
            promise1,
            promise2
        ])

        console.log(fileData1, "---------file1----------")
        console.log(fileData2, "---------file2----------")

    }

    async function deleteFile() {
        fs.unlink('file1.txt')
        console.log("file deleted")
    }

    async function directory() {
        try {
            fs.mkdir('newDir', (err) => {
                if (err) {
                    console.error('Error creating directory', err);
                } else {
                    console.log('Directory created successfully!');
                }
            });

            fs.readdir('.', (err, files) => {
                if (err) {
                    console.error('Error reading directory', err);
                } else {
                    console.log('Directory contents:', files);
                }
            });

            fs.rmdir('newDir')
        } catch (error) {
            console.log(error, "=-=-=-=-error=-=-=-=-")
        }
    }
    // createFile()
    // readFile()
    // deleteFile()
    directory()

    console.log("end of task")
}

manipulateFile()




promises

Promise.resolve()
.then(() => console.log("1"))
setTimeout(()=> console.log(2), 10)
queueMicrotask(() => {
    console.log("3")
    queueMicrotask(()=> console.log("4"))
})
console.log("5")