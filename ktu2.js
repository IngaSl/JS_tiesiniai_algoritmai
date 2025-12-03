"use strict";
const prompt = require("prompt-sync")();

let fish = +prompt("Kiek žuvų gyvena akvariume? ");
let dayFish = +prompt("Kiek žuvų į akvariumą įdedama kiekvieną dieną? ");
let day = +prompt("Kiek dienų praėjo? ");

let totalFish = fish + dayFish * day;

console.log(`Po ${day} dienų akvariume gyvens ${totalFish} žuvų.`);
