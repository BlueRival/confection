// A sentence of the template with its values filled in. The words of the product are files of the template, and a sentence there marks the place of a
// value with a name in two pairs of braces (`{{columns}}`). It is here, with the definitions of those files, because the mark is part of what they are. Pure.
import { BuilderError } from '../pipeline/builder-error.ts';

/** The text with each name in two pairs of braces replaced by its value. A name with no value is a fault of the words, and throws. */
export const filled = (text: string, values: Readonly<Record<string, string | number>>): string =>
  text.replace(/\{\{([A-Za-z]+)\}\}/g, (_whole, name: string) => {
    const value = values[name];
    if (value === undefined) {
      throw new BuilderError(`the words name {{${name}}}, which has no value here: ${text}`);
    }
    return String(value);
  });
