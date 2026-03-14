import { reverseString } from "./reverseString";

test('reverses string', () => {
    expect(reverseString('Please')).toBe('esaelP')
});

test('reverses empty string', () => {
    expect(reverseString('')).toBe('')
});

test('reverses random characters', () => {
    expect(reverseString('jn5?-1sF')).toBe('Fs1-?5nj')
});

test('throws on invalid input', () => {
    expect(() => reverseString(123)).toThrow('Input must be a string')
});