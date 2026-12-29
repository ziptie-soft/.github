/**
 * Strings kept out of crawlable HTML are stored reversed (by code point) and
 * restored in the browser by static/reveal.js.
 */
export const reverse = (v: string): string => [...v].toReversed().join('');
