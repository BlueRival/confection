// The prefix of a config in the source of the library. The source is written with one prefix, in four spellings: `cf-` in tag, class, event and
// custom property names, `cf.` in the names of the cascade layers, `onCf-` where a component listens to an event of another, and `HTMLCf` in the
// type of an element (`HTMLCfButtonElement`). A config with another prefix gets a copy of the source with every one of them renamed. Decided here, without a file.

const capitalized = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1);

/** The text of a source file with the prefix `from` renamed to `to`. A prefix inside a longer word is left as it is. */
export function renamePrefix(text: string, from: string, to: string): string {
  if (from === to) {
    return text;
  }
  const names = new RegExp(`(?<![A-Za-z0-9])${from}(?=-[a-z]|\\.[a-z])`, 'g');
  const listeners = new RegExp(`\\bon${capitalized(from)}-`, 'g');
  const types = new RegExp(`\\bHTML${capitalized(from)}(?=[A-Z][A-Za-z]*Element\\b)`, 'g');
  return text
    .replace(names, to)
    .replace(listeners, `on${capitalized(to)}-`)
    .replace(types, `HTML${capitalized(to)}`);
}

/** True for a file whose text carries the prefix: a script or a stylesheet. Every other file is copied as it is. */
export const isRenamed = (file: string): boolean => /\.(ts|tsx|css)$/.test(file);
