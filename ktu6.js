"use strict";
const prompt = require("prompt-sync")();

let topBase = +prompt("Trapecijos ilgesniojo pagrindo ilgis: ");
let bottomBase = +prompt("Trapecijos trumpesniojo pagrindo ilgis: ");
let height = +prompt("Trapecijos aukštinės ilgis: ");


let trapeziumArea = (topBase + bottomBase) * height / 2;

console.log(`Trapecijos plotas: ${trapeziumArea}`);
