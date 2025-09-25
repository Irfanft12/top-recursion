// iteration based fibonacci function
function fibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];

    const result = [0, 1];

    for (let i = 2; i < n; i++) {
        result.push(result[i - 2] + result[i - 1]);
    }

    return result;
}

console.log("Iterative fibs ", fibs(8));


// Recursive fibonacci
function recursiveFibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const result = recursiveFibs(n - 1);

    return [...result, result[result.length - 1] + result[result.length - 2]];
}

console.log("recursive fibs ", recursiveFibs(8));