import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { rangeLabel } from './ranges.js';

describe('rangeLabel', () => {
  it('joins a run of consecutive pages as first-last', () => {
    assert.equal(rangeLabel([1, 2, 3, 5]), '1-3, 5');
  });

  it('sorts unsorted input', () => {
    assert.equal(rangeLabel([10, 9, 2, 1, 11]), '1-2, 9-11');
  });

  it('ignores repeats and writes a run of two as a range', () => {
    assert.equal(rangeLabel([4, 4, 5, 5, 7]), '4-5, 7');
  });

  it('returns the empty string for an empty list', () => {
    assert.equal(rangeLabel([]), '');
  });

  it('prints a single page on its own', () => {
    assert.equal(rangeLabel([8]), '8');
  });

  it('keeps several separate runs apart', () => {
    assert.equal(rangeLabel([1, 2, 4, 6, 7, 10]), '1-2, 4, 6-7, 10');
  });

  it('does not modify the input', () => {
    const pages = [3, 1, 2];
    assert.equal(rangeLabel(pages), '1-3');
    assert.deepEqual(pages, [3, 1, 2]);
  });

  it('throws a RangeError for a page that is not a whole number', () => {
    assert.throws(() => rangeLabel([1.5]), RangeError);
    assert.throws(() => rangeLabel([2, Number.NaN]), RangeError);
  });

  it('throws a RangeError for a page below 1', () => {
    assert.throws(() => rangeLabel([0]), RangeError);
    assert.throws(() => rangeLabel([-3]), RangeError);
  });
});