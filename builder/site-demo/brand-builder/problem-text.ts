// What is wrong with a brand file, at the fields of the form that it is about.
import type { Problem } from '../../config/problems.ts';
import { isList, SECTIONS } from './fields.ts';

/** The problems by the path of their setting. A setting that is missing has its problem at its own field, and not at the map around it. */
export function problemsByPath(problems: readonly Problem[]): ReadonlyMap<string, string> {
  return new Map(
    problems.map(({ path, message }) => {
      const [, missing] = /^missing required key "([^"]+)"/u.exec(message) ?? [];
      return missing === undefined ? [path, message] : [path === '' ? missing : `${path}.${missing}`, 'Fill in this setting.'];
    }),
  );
}

const LABELS = new Map(
  SECTIONS.flatMap(({ heading, parts }) =>
    parts.flatMap((part) => [
      [part.path, `${heading}, ${part.label}`] as const,
      ...(isList(part) ? part.fields.map((field) => [`${part.path}[].${field.path}`, `${heading}, ${part.item} #, ${field.label}`] as const) : []),
    ]),
  ),
);

/** The place of a setting in the words of the form: "Brand colors, Brand color 2, Name". A setting that the form does not have keeps its path. */
export function placeOf(path: string): string {
  const [, number] = /\.(\d+)(?:\.|$)/u.exec(path) ?? [];
  return LABELS.get(path.replace(/\.\d+(?=\.|$)/u, '[]'))?.replace('#', String(Number(number) + 1)) ?? path;
}
