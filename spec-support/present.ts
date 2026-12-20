// A value a test needs, such as an element it looks up. When it is not there, the test fails at that line, rather than later on a property of
// nothing.

/** The value, or a failed test when it is null or undefined. */
export function present<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) {
    throw new Error(`A value the test needs is ${String(value)}.`);
  }
  return value;
}
