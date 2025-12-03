function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;

    // Handle Date
    if (obj instanceof Date) return new Date(obj);

    // Handle Array
    if (Array.isArray(obj)) {
        const arrCopy = [];
        for (let i = 0; i < obj.length; i++) {
            arrCopy[i] = deepClone(obj[i]);
        }
        return arrCopy;
    }

    // Handle Object
    const copy = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            copy[key] = deepClone(obj[key]);
        }
    }
    return copy;
}
const deepCloneObj = (obj) => {
    return JSON.parse(JSON.stringify(obj)); // Note: This method has limitations with functions, undefined, and special objects like Date.
};

module.exports = deepCloneObj;
