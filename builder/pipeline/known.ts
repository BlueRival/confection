// A value that earlier code has made sure of, such as the item at a position of a list whose length was checked, or a token the
// template always has. TypeScript cannot see that guarantee, so the value arrives as possibly undefined. Pure.
import { BuilderError } from './builder-error.ts';

/** The value, or a BuilderError with the fault when it is undefined after all. */
export function known<Value>(value: Value | undefined, fault: string): Value {
  if (value === undefined) {
    throw new BuilderError(fault);
  }
  return value;
}
