const fs = require("fs");

let N = fs.readFileSync(0).toString();

let arr = N.split(" ")

let a = arr[0];
let b = arr[1];

a = Number(a)
b = Number(b)

console.log(a + b)