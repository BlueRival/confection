// Removes every match of `pattern` until none is left, so a comment or a tag that removing another one puts together goes too.
export const removeAll = (text: string, pattern: RegExp): string => {
  let before: string;
  let after = text;
  do {
    before = after;
    after = before.replace(pattern, '');
  } while (after !== before);
  return after;
};
