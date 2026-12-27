// What a missing value looks like once it is written into the page.
const BROKEN = /\bNaN\b|\bundefined\b|\[object Object\]|\bInfinity\b|\bInvalid Date\b/gu;
const BEFORE = 30;
const AFTER = 10;

/** The broken values in a text, each with the text around it. The text is read once, however long it is. */
export const brokenIn = (text: string): readonly string[] =>
  Array.from(text.matchAll(BROKEN), (found) => text.slice(Math.max(0, found.index - BEFORE), found.index + found[0].length + AFTER));
