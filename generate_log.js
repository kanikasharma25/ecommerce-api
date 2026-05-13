const fs = require("fs");

const TOTAL_LINES = 1_000_000;
const OUTPUT_FILE = "large-app.log";

const errorPatterns = [
  "Mongo connection failed",
  "Redis timeout",
  "JWT token expired",
  "Payment gateway failed",
  "Database deadlock detected",
];

const stream = fs.createWriteStream(OUTPUT_FILE);

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

let i = 0;

function writeLogs() {

  let ok = true;

  while (i < TOTAL_LINES && ok) {

    const timestamp = new Date().toISOString();

    const line =
      `${timestamp} ERROR: ${randomItem(errorPatterns)}\n`;

    i++;

    ok = stream.write(line);
  }

  // buffer full
  if (i < TOTAL_LINES) {

    stream.once("drain", writeLogs);

  } else {

    stream.end();
  }
}

writeLogs();

stream.on("finish", () => {
  console.log("1 million logs generated successfully");
});