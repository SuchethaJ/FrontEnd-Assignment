"use strict";

// Task 7.1
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const squared = numbers.map((n) => n * n);
const evens = numbers.filter((n) => n % 2 === 0);
const total = numbers.reduce((sum, n) => sum + n, 0);
const sumOfEvenSquares = numbers
  .map((n) => n * n)
  .filter((sq) => sq % 2 === 0)
  .reduce((sum, sq) => sum + sq, 0);

console.log("Task 7.1 squared:", squared);
console.log("Task 7.1 evens:", evens);
console.log("Task 7.1 total:", total);
console.log("Task 7.1 sum of even squares:", sumOfEvenSquares);

// Task 7.2
const users = [
  { name: "John", age: 25, salary: 50000 },
  { name: "Jane", age: 30, salary: 60000 },
  { name: "Bob", age: 35, salary: 55000 },
  { name: "Alice", age: 28, salary: 65000 }
];

const names = users.map((user) => user.name);
const ageAbove28 = users.filter((user) => user.age > 28);
const totalSalary = users.reduce((sum, user) => sum + user.salary, 0);
const groupedByAge = users.reduce((acc, user) => {
  if (!acc[user.age]) acc[user.age] = [];
  acc[user.age].push(user);
  return acc;
}, {});

console.log("Task 7.2 names:", names);
console.log("Task 7.2 age > 28:", ageAbove28);
console.log("Task 7.2 total salary:", totalSalary);
console.log("Task 7.2 grouped by age:", groupedByAge);

// Task 7.3 polyfills
Array.prototype.myMap = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result.push(callback.call(thisArg, this[i], i, this));
    }
  }
  return result;
};

Array.prototype.myFilter = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (accumulator === undefined) {
    while (startIndex < this.length && !(startIndex in this)) {
      startIndex++;
    }
    if (startIndex >= this.length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    accumulator = this[startIndex++];
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }
  return accumulator;
};

console.log("Task 7.3 myMap:", [1, 2, 3].myMap((n) => n * 2));
console.log("Task 7.3 myFilter:", [1, 2, 3, 4].myFilter((n) => n % 2 === 0));
console.log("Task 7.3 myReduce:", [1, 2, 3, 4].myReduce((sum, n) => sum + n, 0));

// Task 7.4
const students = [
  { name: "Arun", marks: 45 },
  { name: "Bhavna", marks: 58 },
  { name: "Charan", marks: 72 },
  { name: "Divya", marks: 90 }
];

const totalGraceMarks = students
  .map((student) => ({
    name: student.name,
    marks: student.marks < 60 ? student.marks + 20 : student.marks
  }))
  .filter((student) => student.marks > 60)
  .reduce((sum, student) => sum + student.marks, 0);

console.log("Task 7.4 total marks after grace/filter:", totalGraceMarks);
