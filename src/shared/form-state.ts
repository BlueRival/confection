// What a browser gives back when it restores a form, after the back button or a reload: the state that a control saved with `setFormValue`.

/** The texts that a control saved as a list of entries, in the order it saved them, or null when it saved no list. */
export function savedEntries(state: unknown): string[] | null {
  if (!(state instanceof FormData)) {
    return null;
  }
  return [...state.values()].filter((entry): entry is string => typeof entry === 'string');
}
