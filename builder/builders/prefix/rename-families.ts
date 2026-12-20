// The color families of a config in the source of the library. The source names the families the way the stock does (blue for the primary color,
// red for the error color, and so on). A config whose families have other names gets a copy of the source with every one of them renamed, so a
// stylesheet that reads `sequential-blue-3` reads the scale of the config's own primary family. Decided here, without a file.
import { z } from 'zod';
import { TEMPLATE_FAMILIES } from '../../lib/engines/config.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const GRADES = '95|90|80|70|60|50|40|30|20|10|5';
const WORD_START = '(?<![A-Za-z0-9_])';
const WORD_END = '(?![A-Za-z0-9_])';

/** The families that a config names differently: the name in the source, then the name in the config. */
export const renamesSchema = z.record(z.string(), z.string()).readonly();
export type Renames = z.infer<typeof renamesSchema>;

const engineDataSchema = z.object({ families: renamesSchema });

/** The renames in the data that the token engines give back. */
export const renamesOf = (data: JsonValue): Renames => engineDataSchema.parse(data).families;

// A family name appears in identifiers only, in these forms. Each form has three groups: the text kept before the name, the name, and what follows.
// The diverging form has two names, so its third group is the second name.
function formsOf(names: string): readonly string[] {
  const every = TEMPLATE_FAMILIES.join('|');
  return [
    // color.<family>.<grade> and color-<family>-<grade>
    `${WORD_START}(color[.-])(${names})([.-](?:${GRADES})${WORD_END})`,
    // <family>-<grade> as a whole word
    `(?<![A-Za-z0-9_-])()(${names})(-(?:${GRADES})${WORD_END})`,
    // color.brand.<family> and color-brand-<family>, the brand anchor of a family
    `${WORD_START}(color[.-]brand[.-])(${names})()${WORD_END}`,
    // sequential.<family> and sequential-<family>, a scale of one family
    `${WORD_START}(sequential[.-])(${names})()${WORD_END}`,
    // diverging.<family>-<family> and diverging-<family>-<family>, a scale between two families
    `${WORD_START}(diverging[.-])(${every})-(${every})${WORD_END}`,
  ];
}

const DIVERGING = 4;
const GROUPS = 3;

/**
 * The text of a source file with each family in `renames` (the name in the source, then the name in the config) renamed. All forms run in one pass,
 * so a swap of two names works.
 */
export function renameFamilies(text: string, renames: Renames): string {
  const pairs = Object.entries(renames).filter(([from, to]) => from !== to);
  if (pairs.length === 0) {
    return text;
  }
  const swap = (family: string): string => renames[family] ?? family;
  const forms = formsOf(pairs.map(([from]) => from).join('|'));
  const pattern = new RegExp(forms.join('|'), 'g');
  return text.replace(pattern, (match: string, ...found: (string | undefined)[]) => {
    const form = forms.findIndex((_, index) => found[index * GROUPS] !== undefined);
    if (form < 0) {
      return match;
    }
    const [before = '', name = '', after = ''] = found.slice(form * GROUPS, form * GROUPS + GROUPS);
    return form === DIVERGING ? `${before}${swap(name)}-${swap(after)}` : `${before}${swap(name)}${after}`;
  });
}

/** True when a config renames at least one family. */
export const hasRenames = (renames: Renames): boolean => Object.entries(renames).some(([from, to]) => from !== to);
