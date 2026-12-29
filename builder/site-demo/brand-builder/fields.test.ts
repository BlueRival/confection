// The form of the brand builder asks for every setting of a brand file, with the values that the schema allows.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { settingsOfSchema } from '../../fixtures/setting-paths.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { isList, settingPaths, worksWith } from './field-types.ts';
import type { Field } from './field-types.ts';
import { SECTIONS, TABS } from './fields.ts';

const parts = SECTIONS.flatMap((section) => section.parts);
const singles = parts.filter((part): part is Field => !isList(part));
// The builder writes the version of the format, asks for the source of the colors at the top of their section, and writes the ink as a map.
const ASKED_ELSEWHERE = ['schema', 'color.seeds.from', 'color.ink'];
// The preview says which two colors the ways around the color wheel lead to.
const NAMED_BY_PREVIEW = ['color.harmonySide'];

describe('the settings that the brand builder asks for', () => {
  it('are all the settings of a brand file, each once', () => {
    const asked = [...parts.flatMap(settingPaths), ...ASKED_ELSEWHERE];
    expect(asked.toSorted()).toEqual(
      settingsOfSchema()
        .map(({ path: setting }) => setting)
        .toSorted(),
    );
  });

  it('offer the values that the schema allows', () => {
    const offered = new Map(singles.flatMap((field) => (field.choices ? [[field.path, field.choices.map(({ value }) => value)] as const] : [])));
    for (const { path: setting, choices } of settingsOfSchema().filter(
      (one) => one.choices.length > 0 && ![...ASKED_ELSEWHERE, ...NAMED_BY_PREVIEW].includes(one.path),
    )) {
      expect(offered.get(setting)?.toSorted(), setting).toEqual(choices.toSorted());
    }
  });

  it('offer the icon sets of the stock', () => {
    const { sets } = JSON.parse(fs.readFileSync(path.join(STOCK_FOLDER, 'icon-sets.json'), 'utf8')) as { sets: object };
    const icons = singles.find((field) => field.path === 'type.iconStyle');
    expect(icons?.choices?.map(({ value }) => value).toSorted()).toEqual(Object.keys(sets).toSorted());
  });

  it('say what holds when a choice, a step or a flag is left out', () => {
    expect(singles.filter(({ kind, unset }) => ['choice', 'steps', 'flag', 'role', 'family'].includes(kind) && unset === undefined)).toEqual([]);
  });

  it('explain every choice of the first questions about color, and what holds without one', () => {
    const rest = SECTIONS.find(({ id }) => id === 'rest')?.parts.filter((part): part is Field => !isList(part) && part.kind === 'choice') ?? [];
    expect(rest.length).toBeGreaterThan(3);
    for (const { path: setting, choices = [], unsetAbout } of rest) {
      expect([...choices.map(({ about }) => about), unsetAbout].every(Boolean), setting).toBe(true);
    }
  });

  it('stand in a tab that opens with something else than folded sections', () => {
    for (const { id } of TABS) {
      expect(SECTIONS.some(({ tab, folded }) => tab === id && folded !== true)).toBe(true);
    }
  });

  it('are left out where they have no effect', () => {
    const harmony = singles.filter(({ path: setting }) => setting === 'color.harmony');
    expect(harmony.map((field) => [worksWith(field, 'keys'), worksWith(field, 'exact')])).toEqual([[true, false]]);
  });
});
