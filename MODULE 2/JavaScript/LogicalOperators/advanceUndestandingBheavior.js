// Example 1: With boolean

console.log(true && true); //true
console.log(true && false); //false 
console.log(falsle && false); //false


// Example 2: With strings and values

console.log("ALI" && "ZARA"); // ZARA - both truthy, return last  
console.log("Ali" && null && "Zara"); // null - first falsy return it
console.log('false' && false); // false ( last falsy value)
console.log(0 && "Hello"); // 0 - falsy, return 0

/*
AND (&&) returns first falsy value, or last if all are truthy.

OR (||) returns first truthy value.
*/



console.log(typeof "Hello"); // string
console.log(typeof 42);      // number
console.log(typeof true);    // boolean
console.log(typeof null);    // object (this is a known bug in JS)
console.log(typeof undefined); // undefined
console.log(isNaN("Hello")); // true
console.log(isNaN(123));     // false
console.log(isNaN("123"));   // false
