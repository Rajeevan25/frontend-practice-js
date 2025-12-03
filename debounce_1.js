function debounce(func, wait) {
    let timeout;
    return function(...args) {  // Preserve 'this' context using arrow function
        const context = this;  // Save 'this' context for later use in func call 
        clearTimeout(timeout); // Clear the previous timeout if it exists  
        timeout = setTimeout(() => func.apply(context, args), wait); // Set a new timeout to call func after wait milliseconds 
    };
}