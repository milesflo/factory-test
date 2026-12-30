const UNITS = [
  ['d', 86400],
  ['h', 3600],
  ['m', 60],
  ['s', 1],
];

/**
 * Parses a duration such as "45s", "1h30m" or "1d" into seconds.
 * Units are d, h, m and s, each at most once and largest first,
 * with whole non-negative numbers and no spaces.
 * Throws a RangeError for anything else, the empty string included.
 */
export function parseDuration(text) {
  if (typeof text !== 'string') {
    throw new RangeError('duration must be a string such as "1h30m"');
  }
  let rest = text;
  let seconds = 0;
  let lastRank = -1;
  while (rest !== '') {
    const match = /^(\d+)([dhms])/.exec(rest);
    if (match === null) {
      throw new RangeError(`invalid duration: ${JSON.stringify(text)}`);
    }
    const rank = UNITS.findIndex(([unit]) => unit === match[2]);
    if (rank <= lastRank) {
      throw new RangeError(
        `units must be largest first and used at most once: ${JSON.stringify(text)}`,
      );
    }
    lastRank = rank;
    seconds += Number(match[1]) * UNITS[rank][1];
    rest = rest.slice(match[0].length);
  }
  if (lastRank === -1) {
    throw new RangeError(`duration is empty: ${JSON.stringify(text)}`);
  }
  return seconds;
}

/**
 * Formats seconds as a duration such as "45s", "1h30m" or "1d",
 * leaving out units that are zero; 0 gives "0s".
 * Throws a RangeError for anything but a non-negative whole number.
 */
export function formatDuration(seconds) {
  if (!Number.isInteger(seconds) || seconds < 0) {
    throw new RangeError('duration must be a non-negative whole number of seconds');
  }
  const parts = [];
  for (const [unit, size] of UNITS) {
    const count = Math.floor(seconds / size);
    if (count > 0) {
      parts.push(`${count}${unit}`);
    }
    seconds %= size;
  }
  return parts.join('') || '0s';
}
