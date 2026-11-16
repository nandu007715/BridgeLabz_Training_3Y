// Q8 – Strict Mode Showdown
"use strict";

console.log("Q8: STRICT MODE SHOWDOWN");

const nonStrictDemo = Function(`
    function demo(a, a) {
        total = 10;       // In non-strict mode this creates/updates a global.
        const deleted = delete total; // Deleting an identifier returns false.
        console.log("Non-strict duplicate parameters: allowed");
        console.log("Non-strict total:", total);
        console.log("Non-strict delete total result:", deleted);
    }
    demo(5, 10);
`);
nonStrictDemo();

// Strict-mode duplicate parameter names cause a parse-time SyntaxError.
// Use Function construction to catch that SyntaxError without stopping this file.
try {
    Function('"use strict"; function demo(a, a) { return a; }');
} catch (error) {
    console.log(`Strict duplicate parameters: ${error.name} - duplicate parameter name is not allowed.`);
}

function strictModeDemo() {
    "use strict";

    try {
        undeclaredTotal = 10;
    } catch (error) {
        console.log(`Strict undeclared assignment: ${error.name} - ${error.message}`);
    }

    const total = 10;
    console.log("Correct declared total:", total);

    const record = { total: 10 };
    delete record.total;
    console.log("Object property deleted:", !("total" in record));
}

strictModeDemo();


function correctDemo(firstNumber, secondNumber) {
    const total = firstNumber + secondNumber;
    console.log("Correct ES6 total:", total);
}

correctDemo(5, 10);
