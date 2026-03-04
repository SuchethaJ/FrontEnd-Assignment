"use strict";

// Task 9.1: Type coercion examples.
console.log("Task 9.1:");
console.log("'5' + 2 =", "5" + 2);
console.log("'5' - 2 =", "5" - 2);
console.log("true + 1 =", true + 1);
console.log("false == 0 =>", false == 0);
console.log("null == undefined =>", null == undefined);
console.log("[] + {} =", [] + {});

// Task 9.2
function getTypeMessage(value) {
  if (value === null) return "Type: null";
  if (Array.isArray(value)) return "Type: array (reference)";
  if (value instanceof Date) return "Type: date object (reference)";

  const type = typeof value;
  switch (type) {
    case "undefined":
      return "Type: undefined (primitive)";
    case "string":
      return "Type: string (primitive)";
    case "number":
      return "Type: number (primitive)";
    case "bigint":
      return "Type: bigint (primitive)";
    case "boolean":
      return "Type: boolean (primitive)";
    case "symbol":
      return "Type: symbol (primitive)";
    case "function":
      return "Type: function (reference)";
    case "object":
      return "Type: object (reference)";
    default:
      return "Unknown type";
  }
}

console.log("Task 9.2:", getTypeMessage("hello"), getTypeMessage(123), getTypeMessage(10n), getTypeMessage(Symbol("id")), getTypeMessage(undefined), getTypeMessage(null), getTypeMessage([1, 2, 3]), getTypeMessage({ a: 1 }), getTypeMessage(function () {}));

// Task 9.3: == vs === with 10 examples.
const comparisons = [
  [5, "5"],
  [0, false],
  [1, true],
  [null, undefined],
  ["\t\n", 0],
  [[], ""],
  [[1], "1"],
  ["0", false],
  [NaN, NaN],
  [{}, {}]
];

console.log("Task 9.3:");
comparisons.forEach(([left, right], index) => {
  console.log(
    "Example " + (index + 1) + ":",
    left,
    "==",
    right,
    "=>",
    left == right,
    "|",
    left,
    "===",
    right,
    "=>",
    left === right
  );
});

// Task 9.4
function splitTruthyFalsy(values) {
  return values.reduce(
    (acc, value) => {
      if (value) {
        acc.truthy.push(value);
      } else {
        acc.falsy.push(value);
      }
      return acc;
    },
    { truthy: [], falsy: [] }
  );
}

const mixedValues = [0, 1, "", "hello", null, undefined, [], {}, NaN, "0", false, true];
console.log("Task 9.4:", splitTruthyFalsy(mixedValues));
