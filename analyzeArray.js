function analyzeArray (numArray) {
    
}

function arrayAverage (numArray) {
    let average = 0;
    numArray.forEach(num => {
        average += num
    });

    return average / numArray.length;
}

function arrayMin (numArray) {
    return Math.min(...numArray);
}

function arrayMax (numArray) {
    return Math.max(...numArray)
}

function arrayLength (numArray) {
    return numArray.length
}

console.log(arrayLength([1,8,3,4,2,6]))