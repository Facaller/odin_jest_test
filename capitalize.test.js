import { capitalize } from "./capitalize";

test('capitalizes first letter', () => {
    expect(capitalize('string')).toBe('String')
});

test('capitalized letter remains the same', () => {
    expect(capitalize('String')).toBe('String')
});

test('capitalize single letter', () => {
    expect(capitalize('v')).toBe('V')
});

test('empty string should throw error', () => {
    expect(() => capitalize('')).toThrow(Error)
});