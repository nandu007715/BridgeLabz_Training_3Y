// Q9 – JSON Audit
"use strict";

const rawData = [
    '{"user":"Alex","age":25}',
    '{"id":2}',
    '{invalid}',
    '{"user":"Mina","age":"22"}'
];

const cleanData = [];
const auditErrors = [];
const under18Users = [];

console.log("Q9: JSON AUDIT");
console.log("--------------------------------");

for (let index = 0; index < rawData.length; index++) {
    const lineNumber = index + 1;

    try {
        debugger;

        const parsed = JSON.parse(rawData[index]);

        if (parsed.user === undefined || parsed.age === undefined) {
            throw new Error("Missing required key: user or age.");
        }

        const age = Number(parsed.age);
        if (!Number.isFinite(age)) {
            throw new Error("Age must be a valid number.");
        }

        const cleanEntry = { user: parsed.user, age: age };
        cleanData.push(cleanEntry);

        if (age < 18) {
            under18Users.push(cleanEntry);
        }

        console.log(`Line ${lineNumber}: VALID`, cleanEntry);
    } catch (error) {
        auditErrors.push({ line: lineNumber, message: error.message });
        console.log(`Line ${lineNumber}: ERROR - ${error.message}`);
    }
}

console.log("\nClean data:", cleanData);
console.log("Audit errors:", auditErrors);
console.log("Users under 18:", under18Users);
console.log(`Valid entries: ${cleanData.length}`);
console.log(`Invalid entries: ${auditErrors.length}`);
