console.log("stream starts")
const fs = require('fs')

// const data = fs.readFile("C:\\Users\\node-2025\\Downloads\\2306150-sd_960_540_30fps.mp4", 'utf-8', (err, data) => {
//     console.log(data, "-----data-----")
// })

const stream = fs.createReadStream("C:\\Users\\node-2025\\Downloads\\2306150-sd_960_540_30fps.mp4")


// use highWaterMark to change chunk size:
// const stream = fs.createReadStream("C:\\Users\\node-2025\\Downloads\\2306150-sd_960_540_30fps.mp4", {
//   highWaterMark: 1024
// })

stream.on("data", (chunk) => {
    // console.log(chunk)
    console.log("Size: ", chunk.length, " bytes")

    stream.pause()
    console.log("stream paused")

    setTimeout(() => {
        console.log("resuming stream")
        stream.resume()
    }, 1000)
})

stream.on("end", () => {
    console.log("stream ends")
})

stream.on("error", (err) => {
    console.log("Error occured: ", err)
})


