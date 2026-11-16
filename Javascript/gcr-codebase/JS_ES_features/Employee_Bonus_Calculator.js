// Q2 – Employee Bonus Calculator
"use strict";

const employees = [
    { name: "Amit", salary: "45000", years: "5" },
    { name: "Sara", salary: "38000", years: "2" },
    { name: "Kiran", salary: "52000", years: "7" }
];

console.log("Q2: EMPLOYEE BONUS CALCULATOR");
console.log("--------------------------------");

try {
    for (const employee of employees) {
        // Validate required properties before converting them.
        if (!employee || employee.name === undefined ||
            employee.salary === undefined || employee.years === undefined) {
            throw new Error("Employee has a missing required property.");
        }

        const salary = Number(employee.salary);
        const years = Number(employee.years);

        if (!Number.isFinite(salary) || !Number.isFinite(years)) {
            throw new Error(`Invalid salary or years for ${employee.name}.`);
        }

        const bonusRate = years > 3 ? 0.10 : 0.05;
        const bonus = salary * bonusRate;
        const totalSalary = salary + bonus;

        console.log(
            `Name: ${employee.name} | Salary: ₹${salary.toFixed(2)} | ` +
            `Experience: ${years} years | Bonus: ₹${bonus.toFixed(2)} | ` +
            `Total: ₹${totalSalary.toFixed(2)}`
        );
    }
} catch (error) {
    console.log("Error while calculating bonus:", error.message);
}

