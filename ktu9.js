"use strict";
const prompt = require("prompt-sync")();

let cookies = +prompt("Kiek sausainių iškepė Tautvydas? ");
let peopleCokies = +prompt("Keli draugai dar atsinešė po tiek pat sausainių? ");
let allPeople = +prompt("Kiek žmonių iš viso dalyvavo šventėje? ");

let totalCookies = Math.floor((cookies * peopleCokies + cookies) / allPeople);
let leftCookies = (cookies * peopleCokies + cookies) % allPeople;

console.log(`Kiekvienas šventės dalyvis gavo po ${totalCookies} sausainius`);
console.log(`Tautvydui papildomai atiteko ${leftCookies} sausainiai`);