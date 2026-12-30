import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { slug } from './slug.js';

describe('slug', () => {
  it('lower-cases the title', () => {
    assert.equal(slug('Hello World'), 'hello-world');
  });

  it('replaces runs of other characters with a single dash', () => {
    assert.equal(slug('  Hello, World!  '), 'hello-world');
    assert.equal(slug('a -- b__c'), 'a-b-c');
    assert.equal(slug('one//two,,three'), 'one-two-three');
  });

  it('has no dash at the start or end', () => {
    assert.equal(slug('-lead-and-trail-'), 'lead-and-trail');
    assert.equal(slug('...'), '');
  });

  it('returns the empty string when nothing is usable', () => {
    assert.equal(slug('!!!'), '');
    assert.equal(slug(''), '');
    assert.equal(slug('  ..  '), '');
  });

  it('removes accents from letters', () => {
    assert.equal(slug('Crème brûlée'), 'creme-brulee');
    assert.equal(slug('ÀÉÎÔÜÇ Ñ'), 'aeiouc-n');
  });

  it('keeps digits', () => {
    assert.equal(slug('Model 123 Test'), 'model-123-test');
  });

  it('keeps the whole slug when it fits within maxLength', () => {
    assert.equal(slug('one two', 7), 'one-two');
    assert.equal(slug('one two three', 13), 'one-two-three');
  });

  it('cuts at the last dash so words stay whole', () => {
    assert.equal(slug('one two three', 8), 'one-two');
    assert.equal(slug('one two three', 12), 'one-two');
    assert.equal(slug('ab cdefghij', 5), 'ab');
    assert.equal(slug('abcde-fgh', 5), 'abcde');
  });

  it('cuts the first word in the middle when it alone is too long', () => {
    assert.equal(slug('abcdefghij', 4), 'abcd');
    assert.equal(slug('abcdefghij klm', 4), 'abcd');
  });

  it('defaults maxLength to 60', () => {
    assert.equal(slug('x'.repeat(60)), 'x'.repeat(60));
    assert.equal(slug('x'.repeat(61)), 'x'.repeat(60));
  });

  it('returns the empty string for a non-positive maxLength', () => {
    assert.equal(slug('hello', 0), '');
    assert.equal(slug('hello', -5), '');
  });
});
