// Q4 – Debugging Mystery
"use strict";

function showMessage() {
    // Original buggy statement: greeting = "Welcome";
    // In strict mode, assigning to an undeclared identifier throws ReferenceError.
    const greeting = "Welcome";

    debugger;
    console.log(greeting);
}

showMessage();
