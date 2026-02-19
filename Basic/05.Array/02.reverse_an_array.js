//------------------
// Reverse an Array
//------------------

// Time Complexity : O(N)
// Space Complexity: O(1)

function reverseArray(arr){
    let low = 0
    let high = arr.length - 1;

    while(low < high){
        [arr[low],arr[high]] = [arr[high],arr[low]];
        low++;
        high--;
    }

    return arr;
}

let arr = [1,2,3,4,5];
console.log(reverseArray(arr));