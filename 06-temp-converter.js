"use strict";

const val = 100;
const unit = "C";
const u = unit.toUpperCase();

if (u === "C" && val < -273.15) {
    console.log("Invalid temperature");
} else if (u === "F" && val < -459.67) {
    console.log("Invalid temperature");
} else if (u === "K" && val < 0) {
    console.log("Invalid temperature");
} else if (u === "C") {
    const f = val * (9 / 5) + 32;
    const k = val + 273.15;
    console.log(`${val} C = ${f.toFixed(2)} F = ${k.toFixed(2)} K`);
} else if (u === "F") {
    const c = (val - 32) * (5 / 9);
    const k = c + 273.15;
    console.log(`${val} F = ${c.toFixed(2)} C = ${k.toFixed(2)} K`);
} else if (u === "K") {
    const c = val - 273.15;
    const f = c * (9 / 5) + 32;
    console.log(`${val} K = ${c.toFixed(2)} C = ${f.toFixed(2)} F`);
} else {
    console.log("Invalid unit");
}
