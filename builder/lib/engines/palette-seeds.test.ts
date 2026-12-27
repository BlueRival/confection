import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../config/parse-config.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';
import { seedsFromPalette } from './palette-seeds.ts';

const from = (color: Record<string, JsonValue>) => seedsFromPalette(parseConfig({ color }).color);
const seeds = { from: 'keys', keys: [{ hex: '#2557D6' }] };

describe('the brand colors that a palette holds', () => {
  it('changes nothing for a brand that states no palette', () => {
    const { color, statedKeys } = from({ seeds });
    expect(color.seeds?.keys?.map(({ hex }) => hex)).toEqual(['#2557D6']);
    expect(statedKeys).toBeUndefined();
  });

  it('makes the main color the first key color when no key color is given', () => {
    const { color, statedKeys } = from({ palette: { light: { primary: '#B5532A', accent: '#2A8CB5', error: '#C4001A' } } });
    expect(color.seeds?.keys?.map(({ hex }) => hex)).toEqual(['#B5532A', '#2A8CB5', '#C4001A']);
    expect(color.roles).toEqual({ accent: 'seed:2', error: 'seed:3' });
    expect(statedKeys).toBe(2);
  });

  it('takes the strongest color of a palette that has no main color', () => {
    expect(from({ palette: { light: { page: '#FFF8E7', brand: '#12305A' } } }).color.seeds?.keys).toEqual([{ hex: '#12305A' }]);
  });

  it('reads the dark theme when the light one states nothing', () => {
    expect(from({ palette: { dark: { primary: '#D0BCFF' } } }).color.seeds?.keys).toEqual([{ hex: '#D0BCFF' }]);
  });

  it('adds the colors with a meaning to the key colors that are given, and points at one that is there already', () => {
    const { color } = from({
      seeds: { from: 'keys', keys: [{ hex: '#2557D6' }, { hex: '#7A3E9D' }] },
      palette: { light: { accent: '#7a3e9d', success: '#007A3D' } },
    });
    expect(color.seeds?.keys?.map(({ hex }) => hex)).toEqual(['#2557D6', '#7A3E9D', '#007A3D']);
    expect(color.roles).toEqual({ accent: 'seed:2', success: 'seed:3' });
  });

  it('gives a color one meaning, when a brand states it for several', () => {
    const { color } = from({ palette: { light: { primary: '#B3261E', error: '#B3261E', accent: '#0A7285', info: '#0A7285' } } });
    expect(color.seeds?.keys?.map(({ hex }) => hex)).toEqual(['#B3261E', '#0A7285']);
    expect(color.roles).toEqual({ accent: 'seed:2' });
  });

  it('leaves a role alone that the brand file names', () => {
    const { color } = from({
      seeds: { from: 'keys', keys: [{ hex: '#2557D6' }, { hex: '#AA1122' }] },
      roles: { error: 'seed:2' },
      palette: { light: { error: '#C4001A' } },
    });
    expect(color.roles).toEqual({ error: 'seed:2' });
  });

  it('gives the grays the hue of the stated text and backgrounds, and no hue when these have none', () => {
    expect(from({ seeds, palette: { light: { text: '#3B2F1E', page: '#FFFFFF' } } }).color.neutral).toEqual({ hueHex: '#3B2F1E', tint: 'medium' });
    expect(from({ seeds, palette: { light: { text: '#000000', page: '#FFFFFF' } } }).color.neutral).toEqual({ tint: 'none' });
    expect(from({ seeds, palette: { light: { page: '#F3F4F8' } } }).color.neutral).toEqual({ hueHex: '#F3F4F8', tint: 'low' });
    expect(from({ seeds, neutral: { hue: 'warm' }, palette: { light: { text: '#1E2F3B' } } }).color.neutral).toEqual({ hue: 'warm' });
  });

  it('leaves the key colors of a logo to the logo', () => {
    const { color, statedKeys } = from({ seeds: { from: 'logo', logo: 'logo.svg' }, palette: { light: { text: '#3B2F1E', error: '#C4001A' } } });
    expect([color.seeds, color.roles, statedKeys]).toEqual([{ from: 'logo', logo: 'logo.svg' }, undefined, undefined]);
    expect(color.neutral).toEqual({ hueHex: '#3B2F1E', tint: 'medium' });
  });

  it('anchors the family of a role in a config that lists its families', () => {
    const names = ['blue', 'red', 'purple', 'green', 'yellow', 'pink', 'cyan', 'slate'];
    const families = names.map((name, i) => (i === 7 ? { name } : { name, anchor: '#2557D6' }));
    const { color } = from({
      brand: [{ name: 'blue', hex: '#2557D6' }],
      families,
      neutral: { name: 'slate' },
      palette: { light: { error: '#C4001A' } },
    });
    expect(color.families?.map(({ anchor }) => anchor).slice(0, 3)).toEqual(['#2557D6', '#C4001A', '#2557D6']);
  });
});
