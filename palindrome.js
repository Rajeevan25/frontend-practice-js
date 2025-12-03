// /c:/projects-starting/javascript/palindrome.js
// Simple palindrome checker (ignores case and non-alphanumeric characters)

function isPalindrome(input) {
    if (input == null) return false;
    const s = String(input).toLowerCase().replace(/[^a-z0-9]/g, ''); // remove punctuation and spaces 
    return s === s.split('').reverse().join(''); // check if string is the same forwards and backwards
}

module.exports = isPalindrome;
module.exports.isPalindrome = isPalindrome;

// CLI: node palindrome.js <word>
if (require.main === module) {
    const arg = process.argv[2];
    if (!arg) {
        console.error('Usage: node palindrome.js <word>');
        process.exit(1);
    }
    console.log(isPalindrome(arg));
}

// Example usage:
// console.log(isPalindrome("A man, a plan, a canal: Panama")); // true     