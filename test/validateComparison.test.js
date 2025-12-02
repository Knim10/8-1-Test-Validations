// test/validateComparison.test.js

var assert = require('chai').assert;
var validateComparison = require('../app/validateComparison');

describe("validateComparison - compare two values and return the larger", function () {

  it("5 and 6 should return 6", function () {
    assert.strictEqual(validateComparison(5, 6), 6);
  });

  it("4 and 3 should return 4", function () {
    assert.strictEqual(validateComparison(4, 3), 4);
  });

  it("3 and 3 should return 'The amounts are equal'", function () {
    assert.strictEqual(
      validateComparison(3, 3),
      "The amounts are equal"
    );
  });

  it("'a' and 5 should return error for Value 1", function () {
    assert.strictEqual(
      validateComparison('a', 5),
      "Please enter a number in Value 1"
    );
  });

  it("5 and 'a' should return error for Value 2", function () {
    assert.strictEqual(
      validateComparison(5, 'a'),
      "Please enter a number in Value 2"
    );
  });

  it("'' and 5 should return error for Value 1", function () {
    assert.strictEqual(
      validateComparison('', 5),
      "Please enter a number in Value 1"
    );
  });

  it("5 and '' should return error for Value 2", function () {
    assert.strictEqual(
      validateComparison(5, ''),
      "Please enter a number in Value 2"
    );
  });

  it("-1 and 5 should return 5", function () {
    assert.strictEqual(validateComparison(-1, 5), 5);
  });

  it("+34 and -30 should return 34", function () {
    // +34 is represented as a string to preserve the '+' sign in the test input
    assert.strictEqual(
      validateComparison('+34', -30),
      34
    );
  });

  it("-5 and -6 should return -5", function () {
    assert.strictEqual(validateComparison(-5, -6), -5);
  });

  it("5 and -1 should return 5", function () {
    assert.strictEqual(validateComparison(5, -1), 5);
  });

  it("1.5 and 2 should return 2", function () {
    assert.strictEqual(validateComparison(1.5, 2), 2);
  });

  it("2 and 1.5 should return 2", function () {
    assert.strictEqual(validateComparison(2, 1.5), 2);
  });

  it("'3/4' and 1 should return error for Value 1", function () {
    assert.strictEqual(
      validateComparison('3/4', 1),
      "Please enter a number in Value 1"
    );
  });

  it("'5b' and 3 should return error for Value 1", function () {
    assert.strictEqual(
      validateComparison('5b', 3),
      "Please enter a number in Value 1"
    );
  });

  it("3 and '5b' should return error for Value 2", function () {
    assert.strictEqual(
      validateComparison(3, '5b'),
      "Please enter a number in Value 2"
    );
  });

  it("'' and 5 (duplicate case) should return error for Value 1", function () {
    assert.strictEqual(
      validateComparison('', 5),
      "Please enter a number in Value 1"
    );
  });

  it("5 and '' (duplicate case) should return error for Value 2", function () {
    assert.strictEqual(
      validateComparison(5, ''),
      "Please enter a number in Value 2"
    );
  });

});
