const fs = require("fs");

let a = Number(fs.readFileSync(0).toString());

let a2 = a * 2 + 3

console.log(a2)
