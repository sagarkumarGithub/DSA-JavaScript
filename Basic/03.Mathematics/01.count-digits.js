const countDigits = (num) => {
    let count = 0;
    while(num > 0){
        num = Math.floor(num/10);
        count++;
    }
    return count
}

console.log("Count of the number is :",countDigits(1234));
console.log("Count of the number is :",countDigits(55433431));
