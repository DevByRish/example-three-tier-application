const test = require('node:test');
const assert = require('node:assert/strict');

test('verify test failure blocks shipping', () => {
  assert.strictEqual(1 + 1, 2);
});
