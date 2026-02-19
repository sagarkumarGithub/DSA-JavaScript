// ITERATIVE SOLUTION
const findFactorial = (num) => {
    let fact = 1;
    for(let i=2; i<=num; i++){
        fact = fact * i;
    }
    return fact;
}

console.log("ITERATIVE :",findFactorial(6));

// RECURSIVE SOLUTION
const findFactorialRecursive = (num) => {
    if(num === 1) return 1;
    return num * findFactorialRecursive(num-1);
}

console.log("RECURSIVE :",findFactorialRecursive(6));