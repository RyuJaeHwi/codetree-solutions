const fs = require("fs");

let input = fs.readFileSync(0).toString();

let arr = input.split(" ");

let a = Number(arr[0])
let b = Number(arr[1])

let avg = (a + b) / 2

console.log(a + b, avg.toFixed(1))