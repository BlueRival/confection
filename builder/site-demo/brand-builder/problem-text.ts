// What is wrong with a brand file, at the fields of the form that it is about.
import type { Problem } from '../../config/problems.ts';
import { isList } from './field-types.ts';
import { SECTIONS, TABS } from './fields.ts';

/** The problems by the path of their setting. A setting that is missing has its problem at its own field, and not at the map around it. */
export function problemsByPath(problems: readonly Problem[]): ReadonlyMap<string, string> {
  return new Map(
    problems.map(({ path, message }) => {
      const [, missing] = /^missing required key "([^"]+)"/u.exec(message) ?? [];
      return missing === undefined ? [path, message] : [path === '' ? missing : `${path}.${missing}`, 'Fill in this setting.'];
    }),
  );
}

const TAB_LABELS = new Map(TABS.map(({ id, label }) => [id, label]));
const LABELS = new Map(
  SECTIONS.flatMap(({ tab, parts }) =>
    parts.flatMap((part) => {
      const place = TAB_LABELS.get(tab) ?? tab;
      const fields = isList(part)
        ? part.fields.map((field) => [`${part.path}[].${field.path}`, `${place}, ${part.item} #, ${field.label}`] as const)
        : [];
      return [[part.path, `${place}, ${part.label}`] as const, ...fields];
    }),
  ),
);

/** The place of a setting in the words of the form: "Colors, Brand color 2, Name", with the tab first. A setting that the form does not have keeps its path. */
export function placeOf(path: string): string {
  const [, number] = /\.(\d+)(?:\.|$)/u.exec(path) ?? [];
  return LABELS.get(path.replace(/\.\d+(?=\.|$)/u, '[]'))?.replace('#', String(Number(number) + 1)) ?? path;
}
