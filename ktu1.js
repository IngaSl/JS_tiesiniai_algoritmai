"use strict";
const prompt = require("prompt-sync")();

let mon = +prompt("Kiek pamokų yra pirmadienį? ");
let tue = +prompt("Kiek pamokų yra antradienį? ");
let wed = +prompt("Kiek pamokų yra trečiadienį? ");
let thu = +prompt("Kiek pamokų yra ketvirtadienį? ");
let fri = +prompt("Kiek pamokų yra penktadienį? ");

let totalLessons = mon + tue + wed + thu + fri;
let totalMinutes = totalLessons * 45;

console.log(`Pamokų skaičius: ${totalLessons}`);
console.log(`Tai sudaro minučių: ${totalMinutes}`);
