import { analyzeArray } from "./analyzeArray.js"

test('returns an object', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({})
});