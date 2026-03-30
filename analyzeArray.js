export function analyzeArray (numArray) {
    if (!Array.isArray(numArray)) throw new NonArrayError('Must pass array');
    if (numArray.length === 0) throw new EmptyArrayError('Array cannot be empty');
    if (!numArray.every(n => typeof n === 'number'
        && !Number.isNaN(n))) {
            throw new InvalidEntryError('Array must have valid numbers');
        }

    const analyzedArray = {
        average: arrayAverage(numArray),
        min:     arrayMin(numArray),
        max:     arrayMax(numArray),
        length:  arrayLength(numArray)
    };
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

console.log(analyzeArray([1,-2,3,-4,5,-6,7,8]))