// The initials are the first letters of the first and last name. A single name gives 1 letter.
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0] ?? '?';
  const last = words.at(-1) ?? first;
  return words.length > 1 ? `${first.charAt(0)}${last.charAt(0)}` : first.charAt(0);
}
