import { describe, expect, it } from 'vitest';
import { declarationsIn, typesNamedBy } from './nested-types.ts';

const SELECT = `import type { Tone } from '../tone';
/** One choice. */
export interface Choice {
    value: string;
    tone?: Tone;
}
interface Hidden {
    a: string;
}
export type Entry = Choice | Group;
export type Pair = {
    one: Choice;
    two: Choice;
};
export declare const LIST: Choice[];
/** A heading with the choices under it. */
export interface Group<T = Choice> extends Base {
    options: T[];
    entries: Entry[];
}
`;

describe('declarationsIn', () => {
  it('gives each exported type of a file with its whole declaration, and nothing else of the file', () => {
    const found = declarationsIn(SELECT);
    expect([...found.keys()]).toEqual(['Choice', 'Entry', 'Pair', 'Group']);
    expect(found.get('Entry')).toBe('export type Entry = Choice | Group;');
    expect(found.get('Pair')).toBe('export type Pair = {\n    one: Choice;\n    two: Choice;\n};');
  });
});

describe('typesNamedBy', () => {
  const files = new Map([
    ['a/select.types', declarationsIn(SELECT)],
    ['a/tone', declarationsIn("export type Tone = 'good' | 'Entry';\nexport interface Choice {\n    other: true;\n}\n")],
    ['a/more', declarationsIn('export interface Other {\n    /** Not a Pair. */\n    choice: Choice;\n}\n')],
  ]);
  const names = (id: string, declaration: string): string[] => typesNamedBy([{ name: 'Start', id, declaration }], files).map((type) => type.name);

  it('follows the types that a declaration names, through every level, each once, and ends where two name each other', () => {
    expect(names('.build/src/a/select.types.ts::Start', 'export type Start = Entry;')).toEqual(['Choice', 'Entry', 'Group', 'Start', 'Tone']);
  });

  it('takes the type of the same file when two files have one of that name', () => {
    expect(
      typesNamedBy([{ name: 'Start', id: 'src/a/select.types.tsx::Start', declaration: 'export type Start = Choice;' }], files)[0]?.declaration,
    ).toContain('value: string');
  });

  it('follows no word of a text or a comment', () => {
    expect(names('src/a/x.ts::Start', "/** An Entry. */ export type Start = 'Pair' | Tone;")).toEqual(['Start', 'Tone']);
  });

  it('stops when it cannot tell which of two files a type comes from', () => {
    expect(() => names('src/a/more.ts::Start', 'export type Start = Other;')).toThrow('Choice');
  });
});
