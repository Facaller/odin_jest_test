import { ceasarCipher } from "./ceasarCipher";

test('check if cipher works', () => {
    expect(ceasarCipher('hello', 1)).toBe('ifmmp')
});

test('check wrapping', () => {
    expect(ceasarCipher('abc', 30)).toBe('efg')
});

test('check negative wrapping', () => {
    expect(ceasarCipher('abc', -30)).toBe('wxy')
});

test('case preservation', () => {
    expect(ceasarCipher('HeLLo', 3)).toBe('KhOOr')
});

test('test punctuation', () => {
    expect(ceasarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
});