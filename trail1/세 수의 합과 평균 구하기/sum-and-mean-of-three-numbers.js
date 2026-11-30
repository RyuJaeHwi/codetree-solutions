const fs = require("fs");

let input = fs.readFileSync(0).toString();

let arr = input.split(" ");

let a = Number(arr[0])
let b = Number(arr[1])
let c = Number(arr[2])

let avg = (a + b + c) / 3

console.log(a + b + c)
console.log(parseInt(avg))