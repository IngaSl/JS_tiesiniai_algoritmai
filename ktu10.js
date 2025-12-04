"use strict";
const prompt = require("prompt-sync")();

let candy = +prompt("Kiek saldainių gauna Marius? ");
let eatCandy = +prompt("Po kiek saldainių suvalgo? ");
let days = +prompt("Kelios dienos liko iki Kalėdų? ");

let friendsGetCandys = Math.floor((candy - eatCandy) * days / eatCandy);
let leftCandys = (candy - eatCandy) * days % eatCandy;

console.log(`Marius dovanas paruoš ${friendsGetCandys} draugų.`);
console.log(`Supakavus dovanas liks ${leftCandys} saldainiai.`);