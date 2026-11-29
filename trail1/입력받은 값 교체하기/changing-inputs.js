const fs = require("fs");

let N = fs.readFileSync(0).toString().trim();;

let arr = N.split(" ")

let a = arr[0]
let b = arr[1]

let temp = a;
a = b;
b = temp;

console.log(a, b)