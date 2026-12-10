/** The text of an object as JSON.stringify(value, null, 2) writes it, plus a final line break. A Map is written as an object, in insertion order. */
export function toJson(value: object): string;
