
const add = (a, b) => a + b;
const sub = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) return "Error: cannot divide by zero";
    return a / b;
};


module.exports = { add, sub, multiply, divide };