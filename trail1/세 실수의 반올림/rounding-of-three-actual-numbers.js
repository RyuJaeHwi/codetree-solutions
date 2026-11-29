const fs = require("fs")

let N = fs.readFileSync(0).toString().split("\n")

let a = Number(N[0])
let b = Number(N[1])
let c = Number(N[2])

console.log(a.toFixed(3))
console.log(b.toFixed(3))
console.log(c.toFixed(3))