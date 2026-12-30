import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { clamp } from './clamp.js';

describe('clamp', () => {
  it('returns the value when it is within the range', () => {
    assert.equal(clamp(2, 0, 3), 2);
  });

  it('returns min when the value is below the range', () => {
    assert.equal(clamp(-1, 0, 3), 0);
  });

  it('returns max when the value is above the range', () => {
    assert.equal(clamp(5, 0, 3), 3);
  });

  it('returns the boundary values when the value equals a boundary', () => {
    assert.equal(clamp(0, 0, 3), 0);
    assert.equal(clamp(3, 0, 3), 3);
  });

  it('works with negative ranges', () => {
    assert.equal(clamp(-5, -3, -1), -3);
    assert.equal(clamp(-2, -3, -1), -2);
    assert.equal(clamp(0, -3, -1), -1);
  });

  it('works when min equals max', () => {
    assert.equal(clamp(7, 2, 2), 2);
    assert.equal(clamp(2, 2, 2), 2);
  });

  it('throws a RangeError when min is greater than max', () => {
    assert.throws(() => clamp(1, 3, 0), RangeError);
    assert.throws(() => clamp(1, -1, -2), RangeError);
  });
});