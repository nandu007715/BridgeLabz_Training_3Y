// Q7 – Smart Calculator
"use strict";

const operations = ["add", "divide", "power", "root", "subtract"];
const num1 = 25;
const num2 = 0;

class InvalidOperationError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidOperationError";
    }
}

class CalculationError extends Error {
    constructor(message) {
        super(message);
        this.name = "CalculationError";
    }
}

function calculate(operation, first, second) {
    switch (operation) {
        case "add":
            return first + second;
        case "divide":
            if (second === 0) {
                throw new CalculationError("Cannot divide by zero.");
            }
            return first / second;
        case "power":
            return first ** second;
        case "root":
            if (first < 0) {
                throw new CalculationError("Cannot calculate the real square root of a negative number.");
            }
            return Math.sqrt(first);
        case "subtract":
            return first - second;
        default:
            throw new InvalidOperationError(`Operation "${operation}" is not recognized.`);
    }
}

console.log("Q7: SMART CALCULATOR");
console.log("--------------------------------");

for (const operation of operations) {
    try {
        const result = calculate(operation, num1, num2);
        console.log(`${operation.toUpperCase()}: ${result}`);
    } catch (error) {
        console.log(`${operation.toUpperCase()} ERROR: ${error.name} - ${error.message}`);
    }
}

for (const [operation, first, second] of [
    ["divide", 25, 0],
    ["root", -25, 0],
    ["multiply", 25, 5]
]) {
    try {
        console.log(`${operation}: ${calculate(operation, first, second)}`);
    } catch (error) {
        console.log(`Handled: ${error.name} - ${error.message}`);
    }
}
