arr = [1, 2, 3, 4, 5, 5,4,6,7,8,9,9,10];
let uniqueArr = [...new Set(arr)];                               // Using Set to remove duplicates
console.log(uniqueArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Using filter and indexOf to remove duplicates
let filteredArr = arr.filter((item, index) => arr.indexOf(item) === index); // Keep only the first occurrence
console.log(filteredArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
 
// Using reduce to remove duplicates
let reducedArr = arr.reduce((acc, item) => {
    if (!acc.includes(item)) {
        acc.push(item);
    }
    return acc;
}, []);
console.log(reducedArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Using a temporary object to remove duplicates
let tempObj = {};
let objArr = [];
for (let i = 0; i < arr.length; i++) {
    if (!tempObj[arr[i]]) {   // Check if the element is not already in the tempObj
        tempObj[arr[i]] = true;    // Mark the element as seen
        objArr.push(arr[i]);  // Add the unique element to the result array
    }
}
console.log(objArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


// Using for...of loop with includes to remove duplicates
let loopArr = [];
for (let item of arr) {
    if (!loopArr.includes(item)) {
        loopArr.push(item);
    }
}
console.log(loopArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Using Map to remove duplicates
let map = new Map();
let mapArr = [];
for (let item of arr) {
    if (!map.has(item)) {   // Check if the item is not already in the map
        map.set(item, true);  // Mark the item as seen
        mapArr.push(item);    // Add the unique item to the result array
    }
}
console.log(mapArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


// Using splice to remove duplicates
let spliceArr = [...arr];
for (let i = 0; i < spliceArr.length; i++) {
    if (spliceArr.indexOf(spliceArr[i]) !== i) {  // If the current element's first occurrence is not at the current index
        spliceArr.splice(i, 1);  // Remove the duplicate element
        i--; // Adjust index after removal
    }
}
console.log(spliceArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Using sort and then removing duplicates
let sortArr = [...arr].sort((a, b) => a - b);   // Sort the array first
let uniqueSortArr = [];
for (let i = 0; i < sortArr.length; i++) {
    if (sortArr[i] !== sortArr[i + 1]) { // Compare with the next element
        uniqueSortArr.push(sortArr[i]); // Add to result if it's not a duplicate
    }
}
console.log(uniqueSortArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Using for loop with a temporary array to remove duplicates
let tempArr = [];   
for (let i = 0; i < arr.length; i++) {
    if (tempArr.indexOf(arr[i]) === -1) { // Check if the element is not already in tempArr
        tempArr.push(arr[i]); // Add unique element to tempArr
    }   
}
console.log(tempArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Using JSON methods to remove duplicates (works for primitive types)
let jsonArr = Array.from(new Set(JSON.parse(JSON.stringify(arr))));  // Convert to JSON string and back, then use Set
console.log(jsonArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Using forEach to remove duplicates
let forEachArr = [];        
arr.forEach(item => {
    if (!forEachArr.includes(item)) {
        forEachArr.push(item);
    }
});
console.log(forEachArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
