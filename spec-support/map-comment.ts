// The compile of the spec files writes the source map comment at the end of each module twice. With two, the coverage of the module reads every
// function one line above where it is, so the coverage of a file that a spec also imports directly counts each function twice.
const MAP_COMMENT = /^\/\/# sourceMappingURL=.*$/gm;

/** The code of a compiled module with only its last source map comment, at its end. */
export function oneMapComment(code: string): string {
  const comments = code.match(MAP_COMMENT);
  if (comments === null || comments.length < 2) {
    return code;
  }
  return `${code.replace(MAP_COMMENT, '').trimEnd()}\n${comments.at(-1)}\n`;
}
