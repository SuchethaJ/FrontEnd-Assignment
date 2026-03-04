"use strict";

// Task 5.1
function processArray(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}

console.log("Task 5.1:", processArray([1, 2, 3], (n) => n * n));

// Task 5.2
function calculator(a, b, operationCallback) {
  return operationCallback(a, b);
}

const add = (x, y) => x + y;
const subtract = (x, y) => x - y;
const multiply = (x, y) => x * y;
const divide = (x, y) => (y === 0 ? "Cannot divide by zero" : x / y);

console.log("Task 5.2:", calculator(10, 2, add), calculator(10, 2, subtract), calculator(10, 2, multiply), calculator(10, 2, divide));

// Task 5.3
function fetchData(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "Mock API Data" };
    callback(data);
  }, 2000);
}

fetchData((data) => {
  console.log("Task 5.3:", data);
});

// Task 5.4
function downloadFile(filename, onSuccess, onError) {
  setTimeout(() => {
    const success = Math.random() >= 0.5;
    if (success) {
      onSuccess("Downloaded: " + filename);
    } else {
      onError("Failed to download: " + filename);
    }
  }, 1000);
}

downloadFile(
  "report.pdf",
  (message) => console.log("Task 5.4:", message),
  (error) => console.log("Task 5.4:", error)
);

// Task 5.5
function customSort(arr, compareCallback) {
  const copy = arr.slice();
  for (let i = 0; i < copy.length - 1; i++) {
    for (let j = 0; j < copy.length - i - 1; j++) {
      if (compareCallback(copy[j], copy[j + 1]) > 0) {
        const temp = copy[j];
        copy[j] = copy[j + 1];
        copy[j + 1] = temp;
      }
    }
  }
  return copy;
}

console.log("Task 5.5 ascending:", customSort([5, 1, 4, 2, 3], (a, b) => a - b));
console.log("Task 5.5 descending:", customSort([5, 1, 4, 2, 3], (a, b) => b - a));
