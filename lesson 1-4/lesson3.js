function getFirst(arr){
    return arr[0]
}

function getLast(arr){
    return arr[arr.length - 1]
}

function doubleAll(arr){
    let doubleArr = []
    for(let i=0; i< arr.length; i++){
        doubleArr.push(arr[i] * 2)
    }

    return doubleArr
}

function onlyEvens(arr){
    let evenArr = []
    for(let i=0; i < arr.length; i++){
        if(arr[i] % 2 === 0){
            evenArr.push(arr[i])
        }
    }
    return evenArr
}

function sum(arr){
    let total = 0;
    for(let i=0; i < arr.length; i++){
        total += arr[i]
    }
    return total
}



console.log(getFirst([10, 20, 30]))
console.log(getLast([10, 20, 30]))
console.log(doubleAll([1, 2, 3]))
console.log(onlyEvens([1, 2, 3, 4, 5]))
console.log(sum([1, 2, 3, 4, 5]))

