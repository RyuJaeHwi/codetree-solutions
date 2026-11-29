const fs = require("fs");

let N = fs.readFileSync(0).toString()

let N2 = N.split(" ")

let a = N2[0]
let b = N2[1]

console.log(a * b)