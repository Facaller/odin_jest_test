export function analyzeArray (numArray) {
    const analyzedArray = {};
    
    analyzedArray.average = arrayAverage(numArray);
    analyzedArray.min     = arrayMin(numArray);
    analyzedArray.max     = arrayMax(numArray);
    analyzedArray.length  = arrayLength(numArray);
    
    return analyzedArray;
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

console.log(analyzeArray([1,8,3,4,2,6]))