// Q10 – Nested Hoisting and Closures
"use strict";

function outer() {
    console.log("Outer count before assignment:", count);

    var count = 5;

    function inner() {
        console.log("Inner count before assignment:", count);

        var count = 10;
        console.log("Inner count after assignment:", count);
    }

    inner();
    console.log("Outer count after inner():", count);
}

console.log("Q10: NORMAL INNER FUNCTION");
outer();



console.log("\nQ10: INNER ARROW FUNCTION VERSION");

function outerWithArrow() {
    console.log("Outer count before assignment:", count);
    var count = 5;

    const inner = () => {
       
        console.log("Arrow inner count before assignment:", count);
        var count = 10;
        console.log("Arrow inner count after assignment:", count);
    };

    inner();
    console.log("Outer count after arrow:", count);
}

outerWithArrow();
