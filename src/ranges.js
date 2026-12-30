/**
 * Formats page numbers as a compact label: runs of consecutive pages become
 * `first-last`, separate runs are joined with `, `. The input list is not
 * modified.
 * Throws a RangeError if a page is not a whole number of 1 or more.
 */
export function rangeLabel(pages) {
  for (const page of pages) {
    if (!Number.isInteger(page) || page < 1) {
      throw new RangeError(`page must be a whole number of 1 or more, got ${page}`);
    }
  }

  const sorted = [...new Set(pages)].sort((a, b) => a - b);
  const runs = [];
  for (const page of sorted) {
    const lastRun = runs[runs.length - 1];
    if (lastRun && page === lastRun[1] + 1) {
      lastRun[1] = page;
    } else {
      runs.push([page, page]);
    }
  }
  return runs
    .map(([start, end]) => (start === end ? `${start}` : `${start}-${end}`))
    .join(', ');
}