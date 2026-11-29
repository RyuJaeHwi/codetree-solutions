const fs = require("fs");

let a = Number(fs.readFileSync(0).toString())

let a2 = a + 1.5;

console.log(a2.toFixed(2))