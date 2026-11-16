// Q1 – Dynamic Data Parser
"use strict";

const apiData = ["25", "true", "false", "NaN", "                     ", "100px", "3.14",
    null, undefined];

const validNumbers = [];
const invalidNumbers = [];

console.log("Q1: DYNAMIC DATA PARSER");
console.log("--------------------------------");

for (let i = 0; i < apiData.length; i++) {
    const value = apiData[i];
    const numberValue = Number(value);
    const booleanValue = Boolean(value);
    const stringValue = String(value);

    console.log(`Original: ${String(value)} | Number: ${numberValue} | Boolean: ${booleanValue} | String: "${stringValue}"`);

    const isBlankString = typeof value === "string" && value.trim() === "";
    const isInvalid = Number.isNaN(numberValue) || isBlankString ||
        (typeof value === "string" && value.trim() === "100px");

    if (isInvalid) {
        invalidNumbers.push(value);
        console.log("  -> INVALID numeric data");
    } else {
        validNumbers.push(numberValue);
        console.log("  -> VALID numeric data");
    }
}

console.log("\nValid numeric array:", validNumbers);
console.log("Invalid data array:", invalidNumbers);
console.log(`Summary: ${validNumbers.length} valid, ${invalidNumbers.length} invalid.`);
