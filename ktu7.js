"use strict";
const prompt = require("prompt-sync")();

let cups = +prompt("Puodelių, kuriuos reikia supakuoti, skaičius: ");

let fullBoxes = Math.floor(cups / 3);
let leftCups = cups % 3;

console.log(`Pilnų dėžučių skaičius: ${fullBoxes}`);
console.log(`Nesupakuotų puodelių skaičius: ${leftCups}`);
