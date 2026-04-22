let arr = [5, 6, 3, 7, 8, 10, 24]


function linearSearch(arr, target) {
    for (i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return arr[i]
        }
    }
    return -1
}

console.log(linearSearch(arr, 7));



let num = [25, 35, 77, 45, 90, 55] 

function traversalSearch(num, target) {
    for (i = 0; i < num.length; i++) {
        if (num[i] === target) {
            return num[i]
        }
    }
    return -1
}

console.log(traversalSearch(num, 77))