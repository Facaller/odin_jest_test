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

test('', () =>{

});