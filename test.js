const add = require('./app');
const assert = require('assert');

assert.strictEqual(add(10, 20), 30);

console.log("All tests passed!");
