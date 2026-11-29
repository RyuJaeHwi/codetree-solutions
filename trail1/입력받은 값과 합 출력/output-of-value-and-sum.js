const fs = require("fs");

let N = fs.readFileSync(0).toString().trim();

let arr = N.split(" ");

let a = Number(arr[0])
let b = Number(arr[1])

console.log(a, b, a + b)