#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supported Basic Operations:
 * - Addition (+)
 * - Subtraction (-)
 * - Multiplication (*)
 * - Division (/)
 * 
 * Supported Advanced Operations:
 * - Modulo (%)
 * - Exponentiation (^)
 * - Square Root (√)
 * 
 * Usage: node calculator.js <number1> <operator> <number2>
 * Example: node calculator.js 10 + 5
 */

/**
 * Performs basic arithmetic operations
 * @param {number} a - First operand
 * @param {string} operator - Operator: +, -, *, /
 * @param {number} b - Second operand
 * @returns {number} Result of the operation
 */
function calculate(a, operator, b) {
  switch (operator) {
    // Addition operation
    case '+':
      return a + b;
    
    // Subtraction operation
    case '-':
      return a - b;
    
    // Multiplication operation
    case '*':
      return a * b;
    
    // Division operation
    case '/':
      if (b === 0) {
        throw new Error('Cannot divide by zero');
      }
      return a / b;
    
    // Modulo operation
    case '%':
      if (b === 0) {
        throw new Error('Cannot perform modulo with zero divisor');
      }
      return a % b;
    
    // Exponentiation operation
    case '^':
      return Math.pow(a, b);
    
    default:
      throw new Error(`Unsupported operator: ${operator}. Supported operators are: +, -, *, /, %, ^`);
  }
}

/**
 * Calculates the modulo (remainder) of a divided by b
 * @param {number} a - The dividend
 * @param {number} b - The divisor
 * @returns {number} The remainder of a divided by b
 */
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Cannot perform modulo with zero divisor');
  }
  return a % b;
}

/**
 * Calculates the power of base raised to exponent
 * @param {number} base - The base number
 * @param {number} exponent - The exponent
 * @returns {number} The result of base raised to the exponent
 */
function power(base, exponent) {
  return Math.pow(base, exponent);
}

/**
 * Calculates the square root of a number
 * @param {number} n - The number to find the square root of
 * @returns {number} The square root of n
 */
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Cannot calculate square root of a negative number');
  }
  return Math.sqrt(n);
}

/**
 * Main CLI function
 */
function main() {
  const args = process.argv.slice(2);

  if (args.length !== 3) {
    console.error('Invalid number of arguments');
    console.error('Usage: node calculator.js <number1> <operator> <number2>');
    console.error('Supported operators: +, -, *, /, %, ^');
    console.error('Example: node calculator.js 10 + 5');
    process.exit(1);
  }

  const [num1Str, operator, num2Str] = args;

  // Parse operands
  const num1 = parseFloat(num1Str);
  const num2 = parseFloat(num2Str);

  // Validate operands
  if (isNaN(num1) || isNaN(num2)) {
    console.error('Error: Both operands must be valid numbers');
    process.exit(1);
  }

  try {
    const result = calculate(num1, operator, num2);
    console.log(`${num1} ${operator} ${num2} = ${result}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

// Export the functions for testing
module.exports = { calculate, modulo, power, squareRoot };

// Run the calculator only if this file is executed directly
if (require.main === module) {
  main();
}
