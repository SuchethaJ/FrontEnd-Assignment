"use strict";

// Task 4.1
function repeat(n, action) {
  for (let i = 0; i < n; i++) {
    action(i);
  }
}

console.log("Task 4.1:");
repeat(3, (index) => console.log("Repeat index:", index));

// Task 4.2
function filterArray(arr, condition) {
  const result = [];
  for (const item of arr) {
    if (condition(item)) result.push(item);
  }
  return result;
}

console.log("Task 4.2:", filterArray([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0));

// Task 4.3
function multiplyBy(factor) {
  return function (value) {
    return value * factor;
  };
}

const double = multiplyBy(2);
console.log("Task 4.3:", double(7));

// Task 4.4
function operate(a, b, operation) {
  return operation(a, b);
}

const add = (x, y) => x + y;
const subtract = (x, y) => x - y;
const multiply = (x, y) => x * y;
const divide = (x, y) => (y === 0 ? "Cannot divide by zero" : x / y);

console.log("Task 4.4:", operate(12, 4, add), operate(12, 4, subtract), operate(12, 4, multiply), operate(12, 4, divide));

// Task 4.5
function customForEach(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i, arr);
  }
}

console.log("Task 4.5:");
customForEach(["a", "b", "c"], (item, index) => {
  console.log(index + ":", item);
});
