import { analyzeArray } from "./analyzeArray.js"

test('returns object with correct props', () => {
    const expectedObject = {
        average: 4,
        min: 1,
        max: 8,
        length: 6
    };
    expect(analyzeArray([1,8,3,4,2,6])).toEqual(expectedObject)
});

test('returns an object', () =>{
    expect(typeof analyzeArray([1,8,3,4,2,6])).toBe('object')
});

test('tests array with single element', () =>{
    expect(analyzeArray([3])).toEqual({
        average: 3,
        min: 3,
        max: 3,
        length: 1
    })
});

test('tests array with negative elements', () =>{
    expect(analyzeArray([1,-2,3,-4,5,-6,7,8])).toEqual({
        average: 1.5,
        min: -6,
        max: 8,
        length: 8
    })
});

test('Invalid entry error', () => {
    expect(() => {
        analyzeArray(null)
    }).toThrow(new Error('Must pass array'));
});

test('Empty array', () => {
    expect(() => {
        analyzeArray([])
    }).toThrow(new Error('Array cannot be empty'));
});

test('Invalid array values', () => {
    expect(() => {
        analyzeArray([1,3,'asdas',23,null])
    }).toThrow(new Error('Array must have valid numbers'));
});