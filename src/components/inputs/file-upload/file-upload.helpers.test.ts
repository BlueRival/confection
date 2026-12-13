import { describe, expect, it } from 'vitest';
import { articleFor, sizeText, typeName } from './file-upload.helpers.ts';

const KB = 1024;
const MB = KB * KB;

describe('what a file upload says about files', () => {
  it('writes a size in the largest unit that it fills, and never 1024 of a unit', () => {
    expect([0, 1023, KB, 1536, MB - KB, MB - 1, MB, 2.5 * MB, 12.4 * MB].map(sizeText)).toEqual(
      ['0 bytes', '1023 bytes', '1 KB', '2 KB', '1023 KB', '1.0 MB', '1.0 MB', '2.5 MB', '12 MB']);
  });

  it('names a type that has no name of its own by its extension, its kind, or its group', () => {
    expect(['.sketch', 'video/mp4', 'video/*', 'audio'].map(typeName)).toEqual(['SKETCH', 'MP4', 'video', 'audio']);
  });

  it('puts an before a name that is said with a vowel first, and a before the others', () => {
    expect(['MP4', 'XLSX', 'image', 'audio', 'PDF', 'DOCX', 'video'].map(articleFor)).toEqual(['an', 'an', 'an', 'an', 'a', 'a', 'a']);
  });
});
