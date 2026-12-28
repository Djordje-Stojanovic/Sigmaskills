// Text helpers shared by the pack maintainer scripts. Importing this runs nothing.

/** The first sentence of a description, at most 150 characters. */
export function shortDescription(text) {
  const flat = String(text).replace(/\s+/g, ' ').trim();
  const first = flat.split(/(?<=[.!?])\s/)[0];
  return first.length > 150 ? `${first.slice(0, 147).trimEnd()}...` : first;
}

/** Keep JSON plain ASCII (non-ASCII as \uXXXX), as the hand-curated packs were pasted in. */
export const ascii = (text) => text.replace(/[\u0080-\uffff]/g, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, '0')}`);
