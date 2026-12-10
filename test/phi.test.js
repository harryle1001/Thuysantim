'use strict';
const test = require('node:test');
const assert = require('node:assert');
const phi = require('../src/phi');

test('thang φ: mỗi bậc ≈ ×φ', () => {
  for (const scale of [phi.SPACE, phi.TYPE, phi.DURATION.slice(1), phi.BREAKPOINT]) {
    for (let i = 2; i < scale.length; i++) assert.ok(Math.abs(scale[i] / scale[i - 1] - phi.PHI) < 0.04, `${scale[i - 1]}→${scale[i]}`);
  }
});
test('chia 61.8/38.2 và XP nhân φ', () => {
  assert.deepStrictEqual(phi.split(1000), [618, 382]);
  assert.strictEqual(phi.xpForLevel(1), 100);
  assert.strictEqual(phi.xpForLevel(2), 162);
});
