A.3 JavaScript V8 Engine
1. Explain the V8 engine architecture and how it executes JavaScript code.
The V8 engine is the JavaScript engine used by Google Chrome and Node.js. When JavaScript code is executed, the V8 engine first parses the code and converts it into an Abstract Syntax Tree, which represents the structure of the code. The Ignition interpreter then converts this into bytecode and begins executing it. If certain parts of the code run frequently, the TurboFan optimizing compiler compiles that code into optimized machine code to improve performance.
2. What is the role of Ignition and TurboFan in V8?
Ignition is the interpreter that converts JavaScript code into bytecode and executes it quickly. TurboFan is the optimizing compiler that analyzes frequently executed code and converts it into highly optimized machine code. This combination allows JavaScript to start executing quickly and then become faster over time.
3. How does JIT compilation improve performance?
Just In Time compilation improves performance by compiling frequently executed code into optimized machine code during runtime. Instead of interpreting the same code repeatedly, the optimized machine code allows the processor to execute instructions faster.
4. What is the difference between Call Stack and Memory Heap?
The call stack is a data structure that keeps track of function execution order. When a function is called it is pushed onto the stack, and when it finishes execution it is removed. The memory heap is where objects, arrays, and dynamic data are stored during program execution.
A.2 Variables (var, let, const)
1. Compare var, let, and const with examples
var is function scoped and can be redeclared and updated. It is hoisted and initialized with undefined. let is block scoped and cannot be redeclared in the same scope but can be updated. const is also block scoped but cannot be reassigned after initialization. Example: var x = 10; let y = 20; const z = 30.
2. What is Temporal Dead Zone (TDZ)?
The Temporal Dead Zone is the time between entering a block scope and the actual declaration of a variable declared using let or const. During this period the variable exists but cannot be accessed.
3. What happens when you try to access a let variable before declaration?
Accessing a let variable before its declaration throws a ReferenceError because it is inside the Temporal Dead Zone.
4. Can you reassign a const object's properties?
A const variable cannot be reassigned to a new object, but the properties of that object can still be modified.
A.3 Hoisting
1. Explain hoisting with var, let, and const
Hoisting is JavaScript's behavior where variable and function declarations are moved to the top of their scope during the creation phase. var is initialized with undefined, while let and const remain uninitialized in the Temporal Dead Zone.
2. What is the difference between function declaration and function expression hoisting?
Function declarations are fully hoisted and can be called before they appear in the code. Function expressions are treated like variables and cannot be used before assignment.
3. Predict the output of hoisting scenarios
In hoisting examples, var variables return undefined before declaration, while let and const throw ReferenceError.
4. What is the creation phase and execution phase in JavaScript?
The creation phase allocates memory for variables and functions. The execution phase runs the code line by line and assigns values.
A.5 Functions
1. Difference between function declaration, expression, and arrow function
A function declaration defines a named function and is hoisted. A function expression assigns a function to a variable. Arrow functions are a shorter syntax introduced in ES6 and do not have their own this binding.
2. What are default parameters and rest parameters?
Default parameters provide default values if arguments are not passed. Rest parameters allow a function to accept unlimited arguments as an array.
3. Explain IIFE and its use cases
An Immediately Invoked Function Expression runs immediately after it is defined and is used to create private scope.
4. How do arrow functions differ from regular functions?
Arrow functions have shorter syntax and inherit the this value from their surrounding scope.
5. What does it mean that functions are first class citizens in JavaScript?
Functions can be assigned to variables, passed as arguments, returned from other functions, and stored in data structures.
A.6 Higher Order Functions
1. What is a higher order function? Give three examples
A higher order function is a function that takes another function as an argument or returns a function. Examples include map, filter, and reduce.
2. How is map a higher order function?
map takes a callback function as an argument and applies it to every element of an array.
3. Create a custom higher order function that takes a function as argument
Example: function operate(a,b,fn){ return fn(a,b); }
4. Why are higher order functions important in JavaScript?
They improve code reusability and simplify array manipulation and functional programming patterns.
A.7 Callback Functions
1. What is a callback function and why is it used?
A callback function is a function passed into another function and executed later.
2. Difference between synchronous and asynchronous callbacks
Synchronous callbacks run immediately while asynchronous callbacks run after events like timers or API responses.
3. How do you pass arguments to a callback function?
Arguments can be passed by calling the callback inside another function with parameters.
4. Give three real world examples of callbacks in JavaScript
setTimeout, event listeners, and API request handlers.
A.8 Objects
1. Different ways to create objects in JavaScript
Objects can be created using object literals, constructor functions, classes, or Object.create.
2. How does the delete operator work with objects?
The delete operator removes a property from an object.
3. Explain this keyword in object methods
The this keyword refers to the object that calls the method.
4. What is the difference between shallow and deep copy?
A shallow copy duplicates only top level properties while a deep copy duplicates nested objects as well.
A.9 Arrays and Array Methods
1. Explain map, filter, and reduce with examples
map transforms array elements, filter selects elements based on condition, and reduce converts the array into a single value.
2. What is the difference between map and forEach?
map returns a new array while forEach only iterates without returning a new array.
3. How to chain map, filter, and reduce
Example: arr.filter(...).map(...).reduce(...).
4. What does reduce return and how does accumulator work?
reduce returns a single value while the accumulator stores intermediate results during iteration.
A.10 Destructuring
1. Difference between array and object destructuring
Array destructuring extracts values by position while object destructuring extracts values by property names.
2. How to assign default values in destructuring
Default values can be provided using equals syntax during destructuring.
3. How to rename variables during object destructuring
You can rename variables using colon syntax when extracting object properties.
4. Explain nested destructuring
Nested destructuring allows extraction of values from nested objects or arrays.
A.11 Data Types and Data Comparison
1. List all primitive and reference data types
Primitive types include string, number, boolean, null, undefined, symbol, and bigint. Reference types include object, array, and function.
2. Difference between == and ===
== performs type coercion while === compares both value and type.
3. What are truthy and falsy values
Falsy values include false, 0, empty string, null, undefined, and NaN.
4. Explain type coercion with examples
Type coercion automatically converts types during operations. Example: '5' + 1 becomes '51'.

