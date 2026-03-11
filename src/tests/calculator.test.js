const { calculate } = require('../calculator');

describe('Calculator - Basic Arithmetic Operations', () => {
  
  describe('Addition (+)', () => {
    test('2 + 3 should equal 5', () => {
      expect(calculate(2, '+', 3)).toBe(5);
    });

    test('10 + 20 should equal 30', () => {
      expect(calculate(10, '+', 20)).toBe(30);
    });

    test('Negative numbers: -5 + 3 should equal -2', () => {
      expect(calculate(-5, '+', 3)).toBe(-2);
    });

    test('Decimals: 2.5 + 1.5 should equal 4', () => {
      expect(calculate(2.5, '+', 1.5)).toBe(4);
    });

    test('Zero: 0 + 5 should equal 5', () => {
      expect(calculate(0, '+', 5)).toBe(5);
    });

    test('Two negatives: -3 + -2 should equal -5', () => {
      expect(calculate(-3, '+', -2)).toBe(-5);
    });
  });

  describe('Subtraction (-)', () => {
    test('10 - 4 should equal 6', () => {
      expect(calculate(10, '-', 4)).toBe(6);
    });

    test('5 - 10 should equal -5', () => {
      expect(calculate(5, '-', 10)).toBe(-5);
    });

    test('Negative numbers: -5 - 3 should equal -8', () => {
      expect(calculate(-5, '-', 3)).toBe(-8);
    });

    test('Subtracting negative: 5 - (-3) should equal 8', () => {
      expect(calculate(5, '-', -3)).toBe(8);
    });

    test('Decimals: 10.5 - 2.5 should equal 8', () => {
      expect(calculate(10.5, '-', 2.5)).toBe(8);
    });

    test('Zero: 5 - 0 should equal 5', () => {
      expect(calculate(5, '-', 0)).toBe(5);
    });
  });

  describe('Multiplication (*)', () => {
    test('45 * 2 should equal 90', () => {
      expect(calculate(45, '*', 2)).toBe(90);
    });

    test('7 * 8 should equal 56', () => {
      expect(calculate(7, '*', 8)).toBe(56);
    });

    test('Negative numbers: -4 * 5 should equal -20', () => {
      expect(calculate(-4, '*', 5)).toBe(-20);
    });

    test('Two negatives: -3 * -4 should equal 12', () => {
      expect(calculate(-3, '*', -4)).toBe(12);
    });

    test('Decimals: 2.5 * 4 should equal 10', () => {
      expect(calculate(2.5, '*', 4)).toBe(10);
    });

    test('Zero: 5 * 0 should equal 0', () => {
      expect(calculate(5, '*', 0)).toBe(0);
    });

    test('One: 7 * 1 should equal 7', () => {
      expect(calculate(7, '*', 1)).toBe(7);
    });
  });

  describe('Division (/)', () => {
    test('20 / 5 should equal 4', () => {
      expect(calculate(20, '/', 5)).toBe(4);
    });

    test('10 / 2 should equal 5', () => {
      expect(calculate(10, '/', 2)).toBe(5);
    });

    test('Decimals: 7.5 / 2.5 should equal 3', () => {
      expect(calculate(7.5, '/', 2.5)).toBe(3);
    });

    test('Negative numbers: -20 / 4 should equal -5', () => {
      expect(calculate(-20, '/', 4)).toBe(-5);
    });

    test('Two negatives: -20 / -4 should equal 5', () => {
      expect(calculate(-20, '/', -4)).toBe(5);
    });

    test('Result in decimal: 5 / 2 should equal 2.5', () => {
      expect(calculate(5, '/', 2)).toBe(2.5);
    });

    test('Zero numerator: 0 / 5 should equal 0', () => {
      expect(calculate(0, '/', 5)).toBe(0);
    });
  });

  describe('Edge Cases - Division by Zero', () => {
    test('Division by zero should throw error: 10 / 0', () => {
      expect(() => calculate(10, '/', 0)).toThrow('Cannot divide by zero');
    });

    test('Division by zero should throw error: 0 / 0', () => {
      expect(() => calculate(0, '/', 0)).toThrow('Cannot divide by zero');
    });

    test('Division by zero should throw error: -5 / 0', () => {
      expect(() => calculate(-5, '/', 0)).toThrow('Cannot divide by zero');
    });
  });

  describe('Edge Cases - Unsupported Operators', () => {
    test('Unsupported operator % should throw error', () => {
      expect(() => calculate(10, '%', 3)).toThrow(/Unsupported operator/);
    });

    test('Unsupported operator ^ should throw error', () => {
      expect(() => calculate(2, '^', 3)).toThrow(/Unsupported operator/);
    });

    test('Unsupported operator should mention supported operators', () => {
      expect(() => calculate(10, '&', 5)).toThrow(/\+, -, \*, \//);
    });
  });

  describe('Large Numbers', () => {
    test('Addition with large numbers', () => {
      expect(calculate(1000000, '+', 2000000)).toBe(3000000);
    });

    test('Multiplication with large numbers', () => {
      expect(calculate(1000, '*', 1000)).toBe(1000000);
    });

    test('Division with large numbers', () => {
      expect(calculate(1000000, '/', 1000)).toBe(1000);
    });
  });

  describe('Floating Point Precision', () => {
    test('0.1 + 0.2 should equal 0.3 (with tolerance)', () => {
      const result = calculate(0.1, '+', 0.2);
      expect(result).toBeCloseTo(0.3, 5);
    });

    test('0.3 - 0.1 should equal 0.2 (with tolerance)', () => {
      const result = calculate(0.3, '-', 0.1);
      expect(result).toBeCloseTo(0.2, 5);
    });
  });
});
