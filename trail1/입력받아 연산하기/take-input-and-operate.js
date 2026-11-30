const fs = require("fs");

let input = fs.readFileSync(0).toString();

let arr = input.split("\n");

let a = Number(arr[0])
let b = Number(arr[1])

let a2 = a + 87;
let b2 = b % 10

console.log(a2)
console.log(b2)