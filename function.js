// Demonstrations of call, apply and bind in JavaScript

const person = {
    firstName: 'Alice',
    lastName: 'Smith',
    // method that uses this and extra args
    introduce: function(greeting, punctuation) {
        return `${greeting}, I'm ${this.firstName} ${this.lastName}${punctuation}`;
    }
};

const other = { firstName: 'Bob', lastName: 'Johnson' };

// call: invoke function with explicit this and individual arguments
console.log(person.introduce.call(other, 'Hello', '!'));
// -> "Hello, I'm Bob Johnson!"

// apply: same as call but arguments passed as an array (useful when you have an array)
console.log(person.introduce.apply(other, ['Hi there', '.']));
// -> "Hi there, I'm Bob Johnson."

// bind: returns a new function with this permanently set (and optionally preset leading args)
const boundIntro = person.introduce.bind(other, 'Howdy');
console.log(boundIntro('?')); // -> "Howdy, I'm Bob Johnson?"

// bind for partial application (preset some args)
const greetAlice = person.introduce.bind(person, 'Good morning');
console.log(greetAlice('!')); // -> "Good morning, I'm Alice Smith!"

// Example: borrowing methods (use call/apply to treat an array-like object)
function sumArguments() {
    // arguments is an array-like object; convert to real array using Array.prototype.slice.call
    const argsArray = Array.prototype.slice.call(arguments);
    return argsArray.reduce((a, b) => a + b, 0);
}
console.log(sumArguments.call(null, 1, 2, 3, 4)); // -> 10

// Example: using apply with Math.max to find max in an array
const numbers = [5, 12, 8, 130, 44];
const maxViaApply = Math.max.apply(null, numbers);
console.log('maxViaApply =', maxViaApply); // -> 130

// Modern note: in newer JS, spread (...) replaces many apply use-cases:
// const maxViaSpread = Math.max(...numbers);