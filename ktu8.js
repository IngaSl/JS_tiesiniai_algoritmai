"use strict";
const prompt = require("prompt-sync")();

let cars = +prompt("Automobilių skaičius: ");
let fullFerry = +prompt("Į keltą telpa automobilių: ");

let totalFerry = Math.floor(cars / fullFerry);
let leftCars = cars % fullFerry;

console.log(`Perkels per kartų: ${totalFerry}`);
console.log(`Liks neperkelta: ${leftCars}`);