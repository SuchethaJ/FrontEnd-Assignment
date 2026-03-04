"use strict";

// Task 8.1
const arr = [10, 20, 30, 40, 50];
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  address: {
    city: "Bangalore",
    state: "Karnataka"
  }
};

const [first, second, ...rest] = arr;
const {
  firstName,
  age,
  address: { city },
  firstName: fName
} = person;

console.log("Task 8.1 array:", first, second, rest);
console.log("Task 8.1 object:", firstName, age, city);
console.log("Task 8.1 renamed firstName:", fName);

// Task 8.2
function printUserSummary({ name, role, location = "Unknown" }) {
  return name + " works as " + role + " in " + location;
}

console.log("Task 8.2:", printUserSummary({ name: "Neha", role: "Frontend Developer", location: "Pune" }));

// Task 8.3
let a = 5;
let b = 9;
[a, b] = [b, a];
console.log("Task 8.3 swapped values:", a, b);
