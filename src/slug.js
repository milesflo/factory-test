/**
 * Turns a page title into a URL-friendly slug.
 * Lower-cases the title, removes accents from letters, and replaces every
 * run of other characters with a single '-', with none at the start or end.
 * The result is at most maxLength (default 60) characters: it is cut at the
 * last '-' that keeps it within the limit, so words stay whole. Only a first
 * word that is itself too long is cut in the middle.
 */
export function slug(title, maxLength = 60) {
  const limit = Math.max(0, maxLength);
  const base = String(title)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (base.length <= limit) return base;
  // Include index `limit` so a '-' sitting exactly at the limit still counts.
  const cut = base.slice(0, limit + 1);
  const dash = cut.lastIndexOf('-');
  return dash === -1 ? base.slice(0, limit) : cut.slice(0, dash);
}
