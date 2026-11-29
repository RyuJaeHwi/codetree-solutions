const fs = require("fs")

let N = fs.readFileSync(0).toString().trim().split("\n")

let line1 = N[0].split(" ")

let a = Number(line1[0])
let b = Number(line1[1])
let c = Number(N[1])

console.log(a, b, c)