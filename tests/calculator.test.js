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

  describe('power', () => {
    test('should calculate power of two numbers', () => {
      expect(calc.power(2, 3)).toBe(8);
    });

    test('should handle power of zero', () => {
      expect(calc.power(5, 0)).toBe(1);
    });

    test('should handle negative exponents', () => {
      expect(calc.power(2, -2)).toBe(0.25);
    });
  });

  describe('sqrt', () => {
    test('should calculate square root', () => {
      expect(calc.sqrt(9)).toBe(3);
    });

    test('should handle perfect squares', () => {
      expect(calc.sqrt(16)).toBe(4);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calc.sqrt(-4)).toThrow('Cannot calculate square root of negative number');
    });
  });
});