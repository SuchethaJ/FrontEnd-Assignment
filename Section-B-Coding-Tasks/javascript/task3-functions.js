"use strict";

// Task 3.1: Calculator with default parameters.
function calculator(a = 0, b = 0, operation = "add") {
  switch (operation) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "multiply":
      return a * b;
    case "divide":
      return b === 0 ? "Cannot divide by zero" : a / b;
    default:
      return "Invalid operation";
  }
}

console.log("Task 3.1:", calculator(10, 5, "add"), calculator(10, 5, "subtract"), calculator(10, 5, "multiply"), calculator(10, 5, "divide"));

// Task 3.2: Arrow function with rest parameters.
const sumAll = (...numbers) => numbers.reduce((total, n) => total + n, 0);
console.log("Task 3.2:", sumAll(1, 2, 3, 4, 5));

// Task 3.3: IIFE with private variables and public methods.
const counterModule = (function () {
  let count = 0;
  const createdAt = new Date().toISOString();

  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    getCount() {
      return count;
    },
    getMeta() {
      return { createdAt };
    }
  };
})();

console.log("Task 3.3:", counterModule.increment(), counterModule.increment(), counterModule.getCount(), counterModule.getMeta());

// Task 3.4: Function declaration vs expression hoisting.
function hoistingDifferenceDemo() {
  console.log("Task 3.4:");

  // Function declaration is fully hoisted.
  console.log(declaredFunction());

  try {
    // Function expression variable is hoisted as undefined, not callable before assignment.
    console.log(expressedFunction());
  } catch (error) {
    console.log("Function expression before assignment:", error.message);
  }

  function declaredFunction() {
    return "I am a function declaration";
  }

  var expressedFunction = function () {
    return "I am a function expression";
  };

  console.log(expressedFunction());
}

hoistingDifferenceDemo();
