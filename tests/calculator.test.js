const Calculator = require('../src/calculator');

describe('Calculator', () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  describe('add', () => {
    test('should add two positive numbers', () => {
      expect(calc.add(2, 3)).toBe(5);
    });

    test('should handle negative numbers', () => {
      expect(calc.add(-1, -1)).toBe(-2);
    });

    test('should handle zero', () => {
      expect(calc.add(0, 5)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('should subtract two numbers', () => {
      expect(calc.subtract(5, 3)).toBe(2);
    });

    test('should handle negative results', () => {
      expect(calc.subtract(2, 5)).toBe(-3);
    });
  });

  describe('multiply', () => {
    test('should multiply two numbers', () => {
      expect(calc.multiply(3, 4)).toBe(12);
    });

    test('should handle multiplication by zero', () => {
      expect(calc.multiply(5, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('should divide two numbers', () => {
      expect(calc.divide(10, 2)).toBe(5);
    });

    test('should throw error for division by zero', () => {
      expect(() => calc.divide(10, 0)).toThrow('Division by zero');
    });

    test('should handle decimal results', () => {
      expect(calc.divide(5, 2)).toBe(2.5);
    });
  });
});