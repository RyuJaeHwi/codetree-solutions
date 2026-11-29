const fs = require("fs");

let N = fs.readFileSync(0).toString().split("\n");

let S = N[0];
let T = N[1];

// [S, T] = [T, S];

console.log(T)
console.log(S)