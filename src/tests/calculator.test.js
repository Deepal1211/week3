const { calculate, modulo, power, squareRoot } = require('../calculator');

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
    test('Unsupported operator & should throw error', () => {
      expect(() => calculate(10, '&', 3)).toThrow(/Unsupported operator/);
    });

    test('Unsupported operator should mention supported operators', () => {
      expect(() => calculate(10, '@', 5)).toThrow(/\+, -, \*, \/, %, \^/);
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

describe('Calculator - Advanced Arithmetic Operations', () => {

  describe('Modulo (%)', () => {
    test('5 % 2 should equal 1', () => {
      expect(modulo(5, 2)).toBe(1);
    });

    test('10 % 3 should equal 1', () => {
      expect(modulo(10, 3)).toBe(1);
    });

    test('20 % 7 should equal 6', () => {
      expect(modulo(20, 7)).toBe(6);
    });

    test('15 % 5 should equal 0', () => {
      expect(modulo(15, 5)).toBe(0);
    });

    test('Negative dividend: -10 % 3 should equal -1', () => {
      expect(modulo(-10, 3)).toBe(-1);
    });

    test('Negative divisor: 10 % -3 should equal 1', () => {
      expect(modulo(10, -3)).toBe(1);
    });

    test('Both negative: -10 % -3 should equal -1', () => {
      expect(modulo(-10, -3)).toBe(-1);
    });

    test('Decimal modulo: 10.5 % 3 should equal 1.5', () => {
      expect(modulo(10.5, 3)).toBeCloseTo(1.5, 5);
    });
  });

  describe('Modulo (%) - Edge Cases', () => {
    test('Modulo by zero should throw error', () => {
      expect(() => modulo(10, 0)).toThrow('Cannot perform modulo with zero divisor');
    });

    test('Zero modulo non-zero should equal 0', () => {
      expect(modulo(0, 5)).toBe(0);
    });
  });

  describe('Modulo (%) - Using calculate function', () => {
    test('Calculate with % operator: 10 % 3 should equal 1', () => {
      expect(calculate(10, '%', 3)).toBe(1);
    });

    test('Calculate with % operator: 20 % 7 should equal 6', () => {
      expect(calculate(20, '%', 7)).toBe(6);
    });

    test('Calculate with % operator - modulo by zero', () => {
      expect(() => calculate(10, '%', 0)).toThrow('Cannot perform modulo with zero divisor');
    });
  });

  describe('Exponentiation (^) - Power', () => {
    test('2 ^ 3 should equal 8', () => {
      expect(power(2, 3)).toBe(8);
    });

    test('5 ^ 2 should equal 25', () => {
      expect(power(5, 2)).toBe(25);
    });

    test('2 ^ 8 should equal 256', () => {
      expect(power(2, 8)).toBe(256);
    });

    test('10 ^ 3 should equal 1000', () => {
      expect(power(10, 3)).toBe(1000);
    });

    test('Any number to power 0 should equal 1', () => {
      expect(power(5, 0)).toBe(1);
    });

    test('Any number to power 1 should equal itself', () => {
      expect(power(7, 1)).toBe(7);
    });

    test('Negative base with even exponent: (-2) ^ 2 should equal 4', () => {
      expect(power(-2, 2)).toBe(4);
    });

    test('Negative base with odd exponent: (-2) ^ 3 should equal -8', () => {
      expect(power(-2, 3)).toBe(-8);
    });

    test('Decimal base: 2.5 ^ 2 should equal 6.25', () => {
      expect(power(2.5, 2)).toBe(6.25);
    });

    test('Decimal exponent: 4 ^ 0.5 should equal 2', () => {
      expect(power(4, 0.5)).toBe(2);
    });

    test('Large exponent: 2 ^ 10 should equal 1024', () => {
      expect(power(2, 10)).toBe(1024);
    });

    test('Negative exponent: 2 ^ -2 should equal 0.25', () => {
      expect(power(2, -2)).toBe(0.25);
    });
  });

  describe('Exponentiation (^) - Using calculate function', () => {
    test('Calculate with ^ operator: 2 ^ 3 should equal 8', () => {
      expect(calculate(2, '^', 3)).toBe(8);
    });

    test('Calculate with ^ operator: 5 ^ 2 should equal 25', () => {
      expect(calculate(5, '^', 2)).toBe(25);
    });

    test('Calculate with ^ operator: 2 ^ 8 should equal 256', () => {
      expect(calculate(2, '^', 8)).toBe(256);
    });
  });

  describe('Square Root (√)', () => {
    test('√16 should equal 4', () => {
      expect(squareRoot(16)).toBe(4);
    });

    test('√25 should equal 5', () => {
      expect(squareRoot(25)).toBe(5);
    });

    test('√2 should equal approximately 1.414', () => {
      expect(squareRoot(2)).toBeCloseTo(1.414, 3);
    });

    test('√0 should equal 0', () => {
      expect(squareRoot(0)).toBe(0);
    });

    test('√1 should equal 1', () => {
      expect(squareRoot(1)).toBe(1);
    });

    test('√100 should equal 10', () => {
      expect(squareRoot(100)).toBe(10);
    });

    test('√0.25 should equal 0.5', () => {
      expect(squareRoot(0.25)).toBe(0.5);
    });

    test('√0.01 should equal 0.1', () => {
      expect(squareRoot(0.01)).toBeCloseTo(0.1, 5);
    });

    test('√144 should equal 12', () => {
      expect(squareRoot(144)).toBe(12);
    });
  });

  describe('Square Root (√) - Edge Cases', () => {
    test('√(-1) should throw error for negative number', () => {
      expect(() => squareRoot(-1)).toThrow('Cannot calculate square root of a negative number');
    });

    test('√(-4) should throw error for negative number', () => {
      expect(() => squareRoot(-4)).toThrow('Cannot calculate square root of a negative number');
    });

    test('√(-100) should throw error for negative number', () => {
      expect(() => squareRoot(-100)).toThrow('Cannot calculate square root of a negative number');
    });

    test('Very large number: √1000000 should equal 1000', () => {
      expect(squareRoot(1000000)).toBe(1000);
    });

    test('Very small number: √0.0001 should equal 0.01', () => {
      expect(squareRoot(0.0001)).toBeCloseTo(0.01, 5);
    });
  });

  describe('Integration Tests - Combining Operations', () => {
    test('Calculate addition then modulo: (10 + 5) % 3 = 0', () => {
      const intermediate = calculate(10, '+', 5);
      const result = calculate(intermediate, '%', 3);
      expect(result).toBe(0);
    });

    test('Calculate power then modulo: (2 ^ 4) % 5', () => {
      const intermediate = calculate(2, '^', 4);
      const result = calculate(intermediate, '%', 5);
      expect(result).toBe(1);
    });

    test('Square root of a perfect square', () => {
      expect(squareRoot(calculate(5, '^', 2))).toBe(5);
    });

    test('Power of 2 and then square root', () => {
      const squared = power(7, 2);
      expect(squareRoot(squared)).toBeCloseTo(7, 5);
    });
  });
});
