// app/validateComparison.js

/**
WDV321 Advanced JavaScript

UNIT-8 TDD Using Mocha/Chai Automated Testing

Assignment: 8-1 Develop and test the attached test plan.

Create a function that will accept two numbers. Compare those numbers and display
the larger of the two numbers.

Implement the following tests into Mocha. Refactor the code of your function as needed to 
meet the expectations of the test plan and pass all required tests. 

Test Plan - input two numbers, compare them and display the larger of the two
	
	Value1		Value2		Expected Result
	5			6			6
	4			3			4
	3			3			"The amounts are equal"		They entered numbers, same numbers they are equal
	a			5			"Please enter a number in Value 1"
	5			a			"Please enter a number in Value 2"
	""			5			"Please enter a number in Value 1"
	5			""			"Please enter a number in Value 2"
	-1			5			5
	+34			-30		34
	-5			-6			-5
	5			-1			5
	1.5			2			2
	2			1.5		2
	3/4			1			"Please enter a number in Value 1"	Fractions are not integers or decimal numbers
	5b			3			"Please enter a number in Value 1"
	3			5b			"Please enter a number in Value 2"
	""			5			"Please enter a number in Value 1"
	5			""			"Please enter a number in Value 2"
*/

// Helper to determine if a value is a valid number (integer or decimal)
function isValidNumber(value) {
  // Treat null/undefined as invalid
  if (value === null || value === undefined) {
    return false;
  }

  // Handle empty or whitespace-only strings as invalid
  if (typeof value === 'string' && value.trim() === '') {
    return false;
  }

  const num = Number(value);
  // NaN means it's not a valid numeric format (e.g. "a", "3/4", "5b")
  if (Number.isNaN(num)) {
    return false;
  }

  return true;
}

/**
 * Accepts two values, validates them as numbers, and returns:
 * - the larger of the two numbers, if both are valid and not equal
 * - "The amounts are equal" if both are valid and numerically equal
 * - an error message if either value is not a valid number
 *
 * @param {*} value1
 * @param {*} value2
 * @returns {number|string}
 */
function validateComparison(value1, value2) {
  if (!isValidNumber(value1)) {
    return "Please enter a number in Value 1";
  }

  if (!isValidNumber(value2)) {
    return "Please enter a number in Value 2";
  }

  const num1 = Number(value1);
  const num2 = Number(value2);

  if (num1 === num2) {
    return "The amounts are equal";
  }

  // Return the larger numeric value
  return num1 > num2 ? num1 : num2;
}

module.exports = validateComparison;
