// == and === in JavaScript

// The '==' operator checks for equality with type coercion
console.log(5 == '5'); // true, because '5' is coerced to 5

// The '===' operator checks for equality without type coercion
console.log(5 === '5'); // false, because the types are different

// == vs === with different types
console.log(null == undefined); // true, because both represent 'no value'
console.log(null === undefined); // false, because they are of different types

// null and undefined comparisons
console.log(null == 0); // false, null is only loosely equal to undefined
console.log(undefined == 0); // false, undefined is not equal to any value except null

// null and undefined comparisons using === 
console.log(null === null); // true
console.log(undefined === undefined); // true

let a;        // You intentionally set 'a' to empty , explicitly assign absence of value
let b = null; // You explicitly set 'b' to null but it has no value assigned

console.log(a == b);  // true, because both are considered 'no value'
console.log(a === b); // false, different types