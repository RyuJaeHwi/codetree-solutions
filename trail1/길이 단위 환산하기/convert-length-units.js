const fs = require("fs");

let ft = Number(fs.readFileSync(0).toString());

let ft2 = 30.48 * ft;

console.log(ft2.toFixed(1))