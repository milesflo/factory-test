/**
 * Limits a number to the inclusive range [min, max].
 * Throws a RangeError if min is greater than max.
 */
export function clamp(value, min, max) {
  if (min > max) {
    throw new RangeError('min must not be greater than max');
  }
  return Math.min(Math.max(value, min), max);
}