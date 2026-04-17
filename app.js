// let args = process.argv;

// for (let i = 2; i < args.length; i++) {
//     console.log("Hello ", args[i]);
// }

// const val = require("./math")
// console.log(val)

// const fruitInfo = require("./Fruits")
import { fruitInfo } from "./Fruits/index.js";

console.log(fruitInfo[0].name);