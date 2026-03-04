"use strict";

// Task 10.1: Bank Account with private balance using closure.
function createBankAccount(accountNumber, accountHolder, initialBalance = 0) {
  if (!accountNumber || !accountHolder) {
    throw new Error("Account number and account holder are required.");
  }
  if (typeof initialBalance !== "number" || initialBalance < 0) {
    throw new Error("Initial balance must be a non-negative number.");
  }

  let balance = initialBalance;
  const statement = [];

  function addEntry(type, amount, status, note) {
    statement.push({
      date: new Date().toISOString(),
      type,
      amount,
      status,
      note,
      balanceAfter: balance
    });
  }

  return {
    accountNumber,
    accountHolder,
    deposit(amount) {
      if (typeof amount !== "number" || amount <= 0) {
        addEntry("deposit", amount, "failed", "Invalid amount");
        return "Deposit amount must be greater than 0";
      }
      balance += amount;
      addEntry("deposit", amount, "success", "Amount credited");
      return "Deposited " + amount;
    },
    withdraw(amount) {
      if (typeof amount !== "number" || amount <= 0) {
        addEntry("withdraw", amount, "failed", "Invalid amount");
        return "Withdrawal amount must be greater than 0";
      }
      if (amount > balance) {
        addEntry("withdraw", amount, "failed", "Insufficient funds");
        return "Insufficient balance";
      }
      balance -= amount;
      addEntry("withdraw", amount, "success", "Amount debited");
      return "Withdrawn " + amount;
    },
    getBalance() {
      return balance;
    },
    getStatement() {
      return statement.slice();
    }
  };
}

const myAccount = createBankAccount("ACC1001", "Riya", 1000);
console.log("Task 10.1:", myAccount.deposit(500));
console.log("Task 10.1:", myAccount.withdraw(200));
console.log("Task 10.1:", myAccount.withdraw(5000));
console.log("Task 10.1 Balance:", myAccount.getBalance());
console.log("Task 10.1 Statement:", myAccount.getStatement());

// Task 10.2: Product operations.
const products = [
  { id: 1, name: "Laptop", price: 75000, category: "Electronics" },
  { id: 2, name: "Headphones", price: 2500, category: "Electronics" },
  { id: 3, name: "Shoes", price: 3200, category: "Fashion" },
  { id: 4, name: "Book", price: 600, category: "Education" },
  { id: 5, name: "Phone", price: 55000, category: "Electronics" }
];

function filterByCategory(productList, category) {
  return productList.filter((product) => product.category === category);
}

function findByPriceRange(productList, min, max) {
  return productList.filter((product) => product.price >= min && product.price <= max);
}

function totalValue(productList) {
  return productList.reduce((sum, product) => sum + product.price, 0);
}

function getMostExpensiveProduct(productList) {
  return productList.reduce((maxProduct, product) =>
    product.price > maxProduct.price ? product : maxProduct
  );
}

console.log("Task 10.2 Electronics:", filterByCategory(products, "Electronics"));
console.log("Task 10.2 Price range 1000-10000:", findByPriceRange(products, 1000, 10000));
console.log("Task 10.2 Total value:", totalValue(products));
console.log("Task 10.2 Most expensive:", getMostExpensiveProduct(products));

// Task 10.3: Student Management System.
const students = [
  { id: 1, name: "Anil", marks: [80, 75, 90] },
  { id: 2, name: "Beena", marks: [60, 70, 68] },
  { id: 3, name: "Chetan", marks: [95, 88, 92] },
  { id: 4, name: "Diya", marks: [72, 78, 74] }
];

const studentsWithAverage = students.map((student) => {
  const totalMarks = student.marks.reduce((sum, mark) => sum + mark, 0);
  const average = totalMarks / student.marks.length;
  return {
    ...student,
    average
  };
});

const highPerformers = studentsWithAverage.filter((student) => student.average > 75);

const topper = studentsWithAverage.reduce((top, student) =>
  student.average > top.average ? student : top
);

const reportCards = studentsWithAverage.map((student) => ({
  id: student.id,
  name: student.name,
  marks: student.marks,
  average: Number(student.average.toFixed(2)),
  result: student.average >= 40 ? "Pass" : "Fail"
}));

console.log("Task 10.3 Averages:", studentsWithAverage);
console.log("Task 10.3 Average > 75:", highPerformers);
console.log("Task 10.3 Topper:", topper);
console.log("Task 10.3 Report cards:", reportCards);
