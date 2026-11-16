// Q6 – Pyramid Pattern Generator
"use strict";

const userInput = process.argv[2] ?? ""; 
const defaultLimit = 5;
const parsedLimit = userInput.trim() === "" ? defaultLimit : Number(userInput);
const limit = Number.isInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : defaultLimit;

console.log(`Q6: PYRAMID PATTERN (${limit} ROWS)`);

for (let row = 1; row <= limit; row++) {
    let line = "";

    for (let column = 1; column <= row; column++) {
        line += "* ";
    }

    console.log(line.trim());
}
