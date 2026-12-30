import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { parseDuration, formatDuration } from './duration.js';

describe('parseDuration', () => {
  it('parses a single unit', () => {
    assert.equal(parseDuration('45s'), 45);
    assert.equal(parseDuration('1m'), 60);
    assert.equal(parseDuration('1h'), 3600);
    assert.equal(parseDuration('1d'), 86400);
  });

  it('parses several units largest first', () => {
    assert.equal(parseDuration('1h30m'), 5400);
    assert.equal(parseDuration('2h45m30s'), 9930);
    assert.equal(parseDuration('1d1h1m1s'), 90061);
  });

  it('accepts zero amounts', () => {
    assert.equal(parseDuration('0s'), 0);
    assert.equal(parseDuration('0d0h0m0s'), 0);
  });

  it('throws a RangeError for malformed durations', () => {
    for (const text of ['', '5', 'm', '1x', '-1s', '1.5h', ' 1s', '1s ', '1s1', 's1']) {
      assert.throws(() => parseDuration(text), RangeError, text);
    }
  });

  it('throws a RangeError when units are out of order or repeated', () => {
    for (const text of ['1m1h', '1m1m', '1s1d', '2h1d', '1d1d1s']) {
      assert.throws(() => parseDuration(text), RangeError, text);
    }
  });

  it('throws a RangeError for non-string input', () => {
    for (const value of [45, null, undefined, {}]) {
      assert.throws(() => parseDuration(value), RangeError);
    }
  });
});

describe('formatDuration', () => {
  it('formats whole seconds', () => {
    assert.equal(formatDuration(0), '0s');
    assert.equal(formatDuration(45), '45s');
    assert.equal(formatDuration(59), '59s');
  });

  it('leaves out units that are zero', () => {
    assert.equal(formatDuration(60), '1m');
    assert.equal(formatDuration(3601), '1h1s');
    assert.equal(formatDuration(86400), '1d');
    assert.equal(formatDuration(90061), '1d1h1m1s');
  });

  it('formats several units largest first', () => {
    assert.equal(formatDuration(3661), '1h1m1s');
    assert.equal(formatDuration(86401), '1d1s');
  });

  it('throws a RangeError for invalid input', () => {
    for (const value of [-1, -0.5, 1.5, NaN, Infinity, '60']) {
      assert.throws(() => formatDuration(value), RangeError, String(value));
    }
  });
});

describe('round trip', () => {
  it('formatDuration(parseDuration(text)) returns the original text', () => {
    for (const text of ['0s', '45s', '1h30m', '1d', '1d1h1m1s']) {
      assert.equal(formatDuration(parseDuration(text)), text);
    }
  });
});
