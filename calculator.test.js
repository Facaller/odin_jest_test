import { Calculator } from "./calculator";

const calc = new Calculator;

test('test addition', () => {
    expect(calc.add(10, 5)).toBe(15)
});

test('test subtraction', () => {
    expect(calc.subtract(10, 5)).toBe(5)
});

test('test multiplication', () => {
    expect(calc.multiply(10, 5)).toBe(50)
});

test('test division', () => {
    expect(calc.divide(10, 5)).toBe(2)
});