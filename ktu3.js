"use strict";
const prompt = require("prompt-sync")();

let coinCt5 = +prompt("Kiek yra monetų po 5 ct? ");
let coinCt20 = +prompt("Kiek yra monetų po 20 ct? ");
let coinLt2 = +prompt("Kiek yra monetų po 2 Lt? ");

let totalMoney = coinCt5 * 5/100  +  coinCt20 * 20/100 + coinLt2 * 2;

console.log(`Taupyklėje yra ${totalMoney} Lt.`);