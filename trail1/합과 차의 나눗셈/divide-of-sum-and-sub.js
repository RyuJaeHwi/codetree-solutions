const fs = require("fs");

let input = fs.readFileSync(0).toString();

let arr = input.split(" ");

let a = Number(arr[0])
let b = Number(arr[1])

let an1 = a + b
let an2 = a - b

let an3 = an1 / an2

console.log(an3.toFixed(2))