import { describe, expect, it } from 'vitest';
import { oneMapComment } from './map-comment.ts';

const COMMENT = '//# sourceMappingURL=cf-tag.js.map';

describe('the source map comment of a compiled module', () => {
  it('is left once when the compiler wrote it twice, so coverage reads every line where it is', () => {
    expect(oneMapComment(`const a = 1;\n${COMMENT}\n\n${COMMENT}\n`)).toBe(`const a = 1;\n${COMMENT}\n`);
  });

  it('is left as it is when it is there once', () => {
    expect(oneMapComment(`const a = 1;\n${COMMENT}\n`)).toBe(`const a = 1;\n${COMMENT}\n`);
  });

  it('leaves a module without one as it is', () => {
    expect(oneMapComment('const a = 1;\n')).toBe('const a = 1;\n');
  });

  it('keeps the last comment, which names the map that the compiler wrote last', () => {
    expect(oneMapComment('a;\n//# sourceMappingURL=old.js.map\n//# sourceMappingURL=new.js.map\n')).toBe('a;\n//# sourceMappingURL=new.js.map\n');
  });
});
