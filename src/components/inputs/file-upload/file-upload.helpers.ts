// Pure helpers of the file upload: the words for sizes and file types, and the comparison of two files.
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

export const sizeText = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} bytes`;
  if (Math.round(bytes / 1024) < 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / MB).toFixed(bytes < 10 * MB ? 1 : 0)} MB`;
};

// The name of one accepted type as a person reads it: a listed name, else the extension or the second part of the type in capitals (MP4), else the
// first part of a type that takes every kind of it (video).
export const typeName = (token: string): string => {
  const listed = Object.hasOwn(TYPE_NAMES, token) ? TYPE_NAMES[token] : undefined;
  if (listed) return listed;
  if (token.startsWith('.')) return token.slice(1).toUpperCase();
  const [group = '', kind = ''] = token.split('/');
  return kind === '*' || kind === '' ? group : kind.toUpperCase();
};

// "an" before a name that is said with a vowel first: a word that starts with one (image), or capitals whose first letter is named with one (MP4, XLSX).
export const articleFor = (name: string): string => {
  const spelled = name === name.toUpperCase();
  return (spelled ? /^[AEFHILMNORSX]/ : /^[aeiou]/i).test(name) ? 'an' : 'a';
};

export const list = (items: string[]): string => (items.length < 3 ? items.join(' or ') : `${items.slice(0, -1).join(', ')}, or ${items.at(-1)}`);

export const sameFile = (a: File, b: File): boolean => a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
