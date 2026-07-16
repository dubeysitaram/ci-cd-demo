import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, multiply, divide } from './math.js';

test('add sums two numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('multiply multiplies two numbers', () => {
  assert.equal(multiply(2, 3), 6);
});

test('divide divides two numbers', () => {
  assert.equal(divide(6, 3), 2);
});

test('divide throws on division by zero', () => {
  assert.throws(() => divide(6, 0), /Cannot divide by zero/);
});
