"use strict";

// Task 2.2: Difference between var, let, and const in loops.
function loopScopeDemo() {
  console.log("Task 2.2 - Loop Scope Demo");

  const varFns = [];
  const letFns = [];

  for (var i = 0; i < 3; i++) {
    varFns.push(function () {
      return i;
    });
  }

  for (let j = 0; j < 3; j++) {
    letFns.push(function () {
      return j;
    });
  }

  console.log("var loop closures:", varFns.map(function (fn) { return fn(); }));
  console.log("let loop closures:", letFns.map(function (fn) { return fn(); }));

  for (const value of [10, 20, 30]) {
    console.log("const in loop (new binding each iteration):", value);
  }

  try {
    const fixed = 100;
    // fixed = 200; // Uncomment to see TypeError: Assignment to constant variable.
    console.log("const cannot be reassigned:", fixed);
  } catch (error) {
    console.log(error.message);
  }
}

loopScopeDemo();
