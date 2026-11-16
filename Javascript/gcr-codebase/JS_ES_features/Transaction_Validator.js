// Q3 – Transaction Validator
"use strict";

const transactions = [
    { id: 1, amount: 2000 },
    { id: 2, amount: -500 },
    { id: 3 },
    null
];

const validTransactions = [];
const invalidTransactions = [];

class NegativeAmountError extends Error {
    constructor(message) {
        super(message);
        this.name = "NegativeAmountError";
    }
}

class MissingDataError extends Error {
    constructor(message) {
        super(message);
        this.name = "MissingDataError";
    }
}

class NullTransactionError extends Error {
    constructor(message) {
        super(message);
        this.name = "NullTransactionError";
    }
}

console.log("Q3: TRANSACTION VALIDATOR");
console.log("--------------------------------");

for (const transaction of transactions) {
    try {
        debugger;

        if (transaction === null) {
            throw new NullTransactionError("Transaction entry is null.");
        }
        if (transaction.id === undefined || transaction.amount === undefined) {
            throw new MissingDataError("Transaction is missing id or amount.");
        }
        if (transaction.amount < 0) {
            throw new NegativeAmountError("Transaction amount cannot be negative.");
        }

        validTransactions.push(transaction);
        console.log(`VALID: ID ${transaction.id}, Amount ₹${transaction.amount}`);
    } catch (error) {
        invalidTransactions.push({
            transaction: transaction,
            errorType: error.name,
            message: error.message
        });
        console.log(`INVALID: ${error.name} - ${error.message}`);
    }
}

console.log("\nValid transactions:", validTransactions);
console.log("Invalid transactions:", invalidTransactions);
console.log(`Successful: ${validTransactions.length}`);
console.log(`Failed: ${invalidTransactions.length}`);
