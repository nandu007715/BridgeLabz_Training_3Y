// Q5 – Hoisting Lab: The Sequence Trap
"use strict";

console.log("Q5: ORIGINAL HOISTING BEHAVIOUR");

console.log(score); // undefined

announce(); 

var score = 50;

function announce() {
    console.log("Game started");
}

let status = "ready";

function startGame() {
    console.log(status);
}

startGame(); // ready

console.log("\nQ5: FIXED / CLEAR ORDER");
const fixedScore = 50;
const fixedStatus = "ready";

const announceFixed = () => {
    console.log("Game started");
};

const startGameFixed = () => {
    console.log(fixedStatus);
};

console.log(fixedScore);
announceFixed();
startGameFixed();

