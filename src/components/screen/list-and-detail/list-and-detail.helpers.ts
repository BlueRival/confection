// The value that a navigation key of the list moves the selection to, or undefined for a key that does not move it.
export const targetValue = (values: readonly string[], selected: string, key: string): string | undefined => {
  const index = values.indexOf(selected);
  const last = values.length - 1;
  const moves: Record<string, number> = { ArrowDown: Math.min(index + 1, last), ArrowUp: Math.max(index - 1, 0), Home: 0, End: last };
  const at = moves[key];
  return at === undefined ? undefined : values[at];
};

export const isMoveKey = (key: string): boolean => ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key);
