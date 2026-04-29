//default import
const info = require("./message");

//named import
const { multiply, divide } = require("./calculator");

info(); 
console.log(multiply(5, 10));
console.log(divide(50, 10));