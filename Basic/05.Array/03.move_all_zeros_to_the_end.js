//---------------------------------------
// Move all zeros to the end of an array
//---------------------------------------

// Naive Solution
//----------------

// Time Complexity: O(N²)
// Space Complexity: O(1)

function moveZerosToEndNaive(arr){
    for(let i=0; i<arr.length; i++){
        if(arr[i] === 0){
            for(let j=i+1; j<arr.length; j++){
                if(arr[j] !== 0){
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    break;
                }
            }
        }
    }
    return arr;
}

// Optimized Solution
//-------------------

// Time Complexity: O(N)
// Space Complexity: O(1)

function moveZerosToEndOptimized(arr){
    let count = 0;
    for(let i=0; i<arr.length; i++){
        if(arr[i] !== 0){
            [arr[i],arr[count]] = [arr[count],arr[i]];
            count++;
        }
    }
    return arr;
}

let arr = [0,1,0,3,12];
console.log(moveZerosToEndNaive(arr)); // [1,3,12,0,0]
console.log(moveZerosToEndOptimized(arr)); // [1,3,12,0,0]

