const fs = require("fs");

let input = fs.readFileSync(0).toString().split(":");

let h = Number(input[0])
let m = Number(input[1])

let h2 = h + 1

console.log(`${h2}:${m}`)