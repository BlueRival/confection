// Pure helpers of the file upload: the words for sizes and file types, and the comparison of two files.
import { numberFormat } from '../../../shared/language/numbers';
import { textOf } from '../../../shared/language/language';
import { asReader } from '../../../shared/language/reader';
import type { Audience } from '../../../shared/language/reader';

export const MB = 1024 * 1024;

// Names for the file types that people use. An unlisted type is named by its extension in capital letters.
const TYPE_NAMES: Record<string, string> = {
  'application/pdf': 'PDF',
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'image/*': 'image',
  'text/csv': 'CSV',
  'text/plain': 'TXT',
  'application/msword': 'DOC',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'application/vnd.ms-excel': 'XLS',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
};

// The size of a file in the language: 512 bytes, 34 KB, 2.5 MB.
export const sizeText = (bytes: number, reader: Audience): string => {
  if (bytes < 1024) {
    return textOf(reader, 'bytes', { count: bytes });
  }
  const kb = Math.round(bytes / 1024);
  if (kb < 1024) {
    return `${numberFormat(reader).format(kb)} KB`;
  }
  return `${numberFormat(reader, { maximumFractionDigits: bytes < 10 * MB ? 1 : 0, minimumFractionDigits: bytes < 10 * MB ? 1 : 0 }).format(bytes / MB)} MB`;
};

// The name of one accepted type as a person reads it: a listed name, else the extension or the second part of the type in capitals (MP4), else the
// first part of a type that takes every kind of it (video).
export const typeName = (token: string): string => {
  const listed = Object.hasOwn(TYPE_NAMES, token) ? TYPE_NAMES[token] : undefined;
  if (listed) {
    return listed;
  }
  if (token.startsWith('.')) {
    return token.slice(1).toUpperCase();
  }
  const [group = '', kind = ''] = token.split('/');
  return kind === '*' || kind === '' ? group : kind.toUpperCase();
};

// "an" before a name that is said with a vowel first: a word that starts with one (image), or capitals whose first letter is named with one (MP4, XLSX).
export const articleFor = (name: string): string => {
  const spelled = name === name.toUpperCase();
  return (spelled ? /^[AEFHILMNORSX]/ : /^[aeiou]/i).test(name) ? 'an' : 'a';
};

// Names joined as choices in the language: "PDF or PNG", "PDF, PNG, or JPG".
export const list = (items: string[], reader: Audience): string =>
  new Intl.ListFormat(asReader(reader).language, { type: 'disjunction' }).format(items);

export const sameFile = (a: File, b: File): boolean => a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
