import { describe, expect, it } from 'vitest';
import { articleFor, list, sameFile, sizeText, typeName } from './file-upload.helpers.ts';

const KB = 1024;
const MB = KB * KB;

describe('what a file upload says about files', () => {
  it('writes a size in the largest unit that it fills, and never 1024 of a unit', () => {
    expect([0, 1023, KB, 1536, MB - KB, MB - 1, MB, 2.5 * MB, 12.4 * MB].map((n) => sizeText(n, 'en'))).toEqual([
      '0 bytes',
      '1,023 bytes',
      '1 KB',
      '2 KB',
      '1,023 KB',
      '1.0 MB',
      '1.0 MB',
      '2.5 MB',
      '12 MB',
    ]);
  });

  it('writes a size in the language of the page', () => {
    expect([1, 1023, 2.5 * MB].map((n) => sizeText(n, 'es'))).toEqual(['1 byte', '1023 bytes', '2,5 MB']);
  });

  it('names a type that has no name of its own by its extension, its kind, or its group', () => {
    expect(['.sketch', 'video/mp4', 'video/*', 'audio'].map(typeName)).toEqual(['SKETCH', 'MP4', 'video', 'audio']);
  });

  it('puts an before a name that is said with a vowel first, and a before the others', () => {
    expect(['MP4', 'XLSX', 'image', 'audio', 'PDF', 'DOCX', 'video'].map(articleFor)).toEqual(['an', 'an', 'an', 'an', 'a', 'a', 'a']);
  });

  it('writes names in one sentence, with a comma before the last of three or more', () => {
    expect([['PDF'], ['PDF', 'PNG'], ['PDF', 'PNG', 'CSV']].map((names) => list(names, 'en'))).toEqual(['PDF', 'PDF or PNG', 'PDF, PNG, or CSV']);
    expect(list(['PDF', 'PNG'], 'es')).toBe('PDF o PNG');
  });

  it('takes a file for the same one only when its name, its size and its time of change are the same', () => {
    const file = (name: string, text: string, lastModified: number): File => new File([text], name, { lastModified });
    const first = file('a.csv', 'one', 1);
    expect(
      [file('a.csv', 'two', 1), file('b.csv', 'one', 1), file('a.csv', 'three', 1), file('a.csv', 'one', 2)].map((other) => sameFile(first, other)),
    ).toEqual([true, false, false, false]);
  });
});
