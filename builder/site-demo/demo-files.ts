// Which files of a built library a demo page needs. The page loads components/<tag>.js for each element it names, and each of those loads shared
// files of the same folder. The demo carries only these, so the website does not serve the whole library three times.

// The word `from` of an import stands after a space or a bracket. In "copy-from" it is the end of a string, and so it is in "Choose from", where the next
// text starts with a comma. A name with a value in it, as in `The link from "${from}"`, is a sentence of a template.
const IMPORT = /(?:(?<=[\s}])from\s*|\bimport\s*(?:\(\s*)?)["']([^"',${]+)["']/gu;

/** What the first group of a pattern finds in a text, each once, in order of name. */
function namesFound(text: string, pattern: RegExp): string[] {
  return [...new Set(Array.from(text.matchAll(pattern), (match) => match[1] ?? ''))].toSorted((a, b) => (a < b ? -1 : 1));
}

/** The elements with the prefix that a page names, the ones in templates included, each once, in order of name. */
export function elementsOf(page: string, prefix: string): string[] {
  const tag = new RegExp(`<(${prefix}-[a-z0-9-]+)[\\s>/]`, 'gu');
  return namesFound(page, tag);
}

/** The elements with the prefix that a script of the sample app makes with its function `el`, each once, in order of name. */
export function elementsMadeBy(code: string, prefix: string): string[] {
  const call = new RegExp(`\\bel\\(\\s*'(${prefix}-[a-z0-9-]+)'`, 'gu');
  return namesFound(code, call);
}

/** The files of the same folder that a script imports. An import from anywhere else throws: the demo serves one folder. */
export function importsOf(code: string): string[] {
  return Array.from(code.matchAll(IMPORT), (match) => {
    const specifier = match[1] ?? '';
    if (!/^\.\/[^/]+$/u.test(specifier)) {
      throw new Error(`A demo serves one folder, and a script imports ${specifier}.`);
    }
    return specifier.slice(2);
  });
}

/** Every file that the elements load, each once, in order of name. `read` gives the code of a file of the folder, and throws for a file not there. */
export function filesNeeded(elements: readonly string[], read: (name: string) => string): string[] {
  const found = new Set<string>();
  const waiting = elements.map((element) => `${element}.js`);
  for (let name = waiting.pop(); name !== undefined; name = waiting.pop()) {
    if (found.has(name)) {
      continue;
    }
    found.add(name);
    waiting.push(...importsOf(read(name)));
  }
  return [...found].toSorted();
}
