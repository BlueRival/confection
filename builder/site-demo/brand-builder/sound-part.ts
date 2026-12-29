// The preview of a brand file that has faults: the settings that are wrong are left out, one after the other, so the rest is still shown.
import type { Problem } from '../../config/problems.ts';
import { without } from './brand-file.ts';
import type { Brand } from './brand-file.ts';
import type { Preview, PreviewResult } from './preview-of.ts';

/** No brand file is tried more often than this. */
const MOST_ROUNDS = 12;

export interface Shown {
  /** The preview of the brand file without its faults, or nothing when the file cannot be shown at all. */
  readonly preview?: Preview;
  /** What is wrong, in the order in which it was found. */
  readonly problems: readonly Problem[];
}

const parentOf = (path: string): string => path.split('.').slice(0, -1).join('.');

/** The setting to leave out for a fault: its own, or the nearest one around it that was not tried yet. Nothing when only the whole file is left. */
function settingToDrop(path: string, tried: ReadonlySet<string>): string | undefined {
  let setting = path;
  while (setting !== '' && tried.has(setting)) {
    setting = parentOf(setting);
  }
  return setting === '' ? undefined : setting;
}

/** Whether a fault only says that a setting is missing which was left out here. The visitor did not write that fault. */
const comesFromDrop = (path: string, dropped: ReadonlySet<string>): boolean => [...dropped].some((setting) => setting.startsWith(`${path}.`));

/** Shows a brand file as far as it is right. */
export function soundPart(brand: Brand, previewOf: (brand: Brand) => PreviewResult): Shown {
  const problems: Problem[] = [];
  const dropped = new Set<string>();
  let rest = brand;
  for (let round = 0; round < MOST_ROUNDS; round += 1) {
    const result = previewOf(rest);
    if ('preview' in result) {
      return { preview: result.preview, problems };
    }
    problems.push(...result.problems.filter(({ path }) => !dropped.has(path) && !comesFromDrop(path, dropped)));
    const drops = result.problems.map(({ path }) => settingToDrop(path, dropped)).filter((path) => path !== undefined);
    if (drops.length === 0) {
      return { problems };
    }
    for (const path of drops) {
      dropped.add(path);
      rest = without(rest, path);
    }
  }
  return { problems };
}
