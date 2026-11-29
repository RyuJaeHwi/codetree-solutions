const fs = require("fs");

let N = fs.readFileSync(0).toString().split("\n");

let c = N[0];
let a = Number(N[1]);
let b = Number(N[2]);

console.log(c)
console.log(a.toFixed(2))
console.log(b.toFixed(2))