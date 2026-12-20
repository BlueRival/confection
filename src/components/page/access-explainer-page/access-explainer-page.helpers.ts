// The id of a section: its heading in lower case, with a hyphen between the words.
export const slug = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// The date in a text such as "October 20, 2026" as 2026-10-20, or an empty text when it is not a date.
export const isoDate = (text: string): string => {
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
