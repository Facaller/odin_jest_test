import { ceasarCipher } from "./ceasarCipher";

test('check if cipher works', () => {
    expect(ceasarCipher('hello', 1)).toBe('ifmmp')
});