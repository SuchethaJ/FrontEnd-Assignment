"use strict";

// Task 6.1
const student = {
  name: "Rahul",
  age: 21,
  course: "BCA",
  getDetails() {
    return this.name + " is " + this.age + " years old and studies " + this.course;
  }
};

console.log("Task 6.1:", student.getDetails());

// Task 6.2
function deepClone(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item));
  }

  const clone = {};
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      clone[key] = deepClone(value[key]);
    }
  }
  return clone;
}

const originalObj = { a: 1, b: { c: 2, d: [3, 4] } };
const clonedObj = deepClone(originalObj);
clonedObj.b.c = 99;
console.log("Task 6.2 original:", originalObj, "clone:", clonedObj);

// Task 6.3
function createObjectWithComputedProperty(key, value) {
  return {
    [key]: value,
    createdAt: new Date().toISOString()
  };
}

console.log("Task 6.3:", createObjectWithComputedProperty("favoriteLanguage", "JavaScript"));

// Task 6.4
const nested = {
  name: "Laptop",
  specs: {
    ram: "16GB",
    storage: "512GB"
  }
};

const shallowCopy = { ...nested };
const deepCopy = deepClone(nested);

shallowCopy.specs.ram = "32GB";
deepCopy.specs.storage = "1TB";

console.log("Task 6.4 original after shallow mutation:", nested);
console.log("Task 6.4 shallowCopy:", shallowCopy);
console.log("Task 6.4 deepCopy:", deepCopy);

// Task 6.5
const employee = {
  id: 101,
  name: "Asha",
  department: "Engineering"
};

console.log("Task 6.5 keys:", Object.keys(employee));
console.log("Task 6.5 values:", Object.values(employee));
console.log("Task 6.5 entries:", Object.entries(employee));

Object.entries(employee).forEach(([key, value]) => {
  console.log(key + ":", value);
});
