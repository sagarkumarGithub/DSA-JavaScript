//-----------------------------
// Check if an array is sorted
//-----------------------------

// Time Complexity: O(N) 
// Auxiliary Space: O(1)

function isSorted(arr){

    if(arr.length === 0 || arr.length === 1){
        return true;
    }

    for(let i = 1; i < arr.length; i++){
        if(arr[i] < arr[i-1]){
            return false
        }
    }

    return true;
}

let arr = [1,2,3,4,5];
console.log(isSorted(arr)); // true

arr = [5,4,3,2,1];
console.log(isSorted(arr)); // false