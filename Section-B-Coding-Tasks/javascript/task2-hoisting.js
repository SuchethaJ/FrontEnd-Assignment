"use strict";

// Task 2.1: Predict and explain output.
function predictHoistingOutput() {
  console.log("Task 2.1 - Hoisting Output");

  console.log(a); // undefined (var is hoisted and initialized with undefined)
  var a = 10;
  console.log(a); // 10

  try {
    console.log(b); // ReferenceError (TDZ for let)
  } catch (error) {
    console.log("Error while reading b before declaration:", error.message);
  }

  let b = 20;
  console.log(b); // 20
}

predictHoistingOutput();

// Task 2.3: Temporal Dead Zone with let and const.
function temporalDeadZoneDemo() {
  console.log("\nTask 2.3 - Temporal Dead Zone Demo");

  try {
    console.log(city);
  } catch (error) {
    console.log("let TDZ error:", error.message);
  }
  let city = "Bangalore";
  console.log("city after declaration:", city);

  try {
    console.log(rate);
  } catch (error) {
    console.log("const TDZ error:", error.message);
  }
  const rate = 18;
  console.log("rate after declaration:", rate);
}

temporalDeadZoneDemo();
