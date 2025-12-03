"use strict";
const prompt = require("prompt-sync")();

let wallLength = +prompt("Sienos ilgis metrais ");
let wallHeight = +prompt("Sienos aukštis metrais ");
let brickPrice = +prompt("Plytos kaina Litais ");
let brickLenght = 20 / 100;
let brickHeight = 10 / 100;
let brickArea = brickHeight * brickLenght;
let wallArea = wallHeight * wallLength;

let totalBrick = Math.round(wallArea / brickArea);
let totalBrickPrice = totalBrick * brickPrice;

console.log(`Plytų kiekis: ${totalBrick}`);
console.log(`Plytos kainuos ${totalBrickPrice.toFixed(2)} Lt`);
