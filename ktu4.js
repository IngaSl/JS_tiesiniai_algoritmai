"use strict";
const prompt = require("prompt-sync")();

let speed = +prompt("Koks automobilio greitis? ")/3.6;
let distance = 264;

let time = distance / speed;

console.log(`Automobilis tunelį pravažiuos per ${time.toFixed(2)} s`);
