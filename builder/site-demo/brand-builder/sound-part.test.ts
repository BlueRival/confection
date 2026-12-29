import { describe, expect, it } from 'vitest';
import type { Brand } from './brand-file.ts';
import { valueAt } from './brand-file.ts';
import type { Preview, PreviewResult } from './preview-of.ts';
import { soundPart } from './sound-part.ts';

const preview: Preview = {
  css: '',
  icons: '',
  formats: '',
  mode: 'light',
  fonts: { headings: '', body: '', plain: '' },
  palette: { light: {}, dark: {} },
  keyUses: [],
};

/** A mock of the preview: it refuses the settings that are listed as wrong, and those that need another one that is missing. */
function refusing(wrong: Readonly<Record<string, string>>, needs: Readonly<Record<string, string>> = {}) {
  const seen: Brand[] = [];
  const previewOf = (brand: Brand): PreviewResult => {
    seen.push(brand);
    const faults = Object.entries(wrong).filter(([path]) => valueAt(brand, path) !== undefined);
    const missing = Object.entries(needs).filter(([path, needed]) => valueAt(brand, path) !== undefined && valueAt(brand, needed) === undefined);
    const problems = [
      ...faults.map(([path, message]) => ({ path, message })),
      ...missing.map(([path, needed]) => ({ path, message: `needs ${needed}` })),
    ];
    return problems.length === 0 ? { preview } : { problems };
  };
  return { previewOf, seen };
}

const brand: Brand = {
  color: { seeds: { from: 'keys', keys: [{ hex: 'red' }, { hex: '#112233' }] } },
  type: { body: { family: 'Fira Code' }, headings: { family: 'Aleo' } },
  shape: { corners: 5, lines: 'regular' },
};

describe('the preview of a brand file with faults', () => {
  it('is that of the file itself when nothing is wrong', () => {
    const { previewOf, seen } = refusing({});
    expect(soundPart(brand, previewOf)).toEqual({ preview, problems: [] });
    expect(seen).toEqual([brand]);
  });

  it('leaves out the setting that is wrong, and names it', () => {
    const { previewOf, seen } = refusing({ 'shape.corners': 'must be one of 0, 4' });
    expect(soundPart(brand, previewOf)).toEqual({ preview, problems: [{ path: 'shape.corners', message: 'must be one of 0, 4' }] });
    expect(valueAt(seen.at(-1) ?? {}, 'shape')).toEqual({ lines: 'regular' });
  });

  it('leaves out several at once, so that one fault does not hide the rest of the file', () => {
    const { previewOf, seen } = refusing({ 'shape.corners': 'a', 'type.body': 'b' });
    expect(soundPart(brand, previewOf).problems.map(({ path }) => path)).toEqual(['shape.corners', 'type.body']);
    expect(seen).toHaveLength(2);
    expect(valueAt(seen.at(-1) ?? {}, 'color')).toEqual(brand['color']);
  });

  it('takes a wrong item out of its list', () => {
    const { previewOf, seen } = refusing({ 'color.seeds.keys.0.hex': 'expected a hex color' });
    expect(soundPart({ color: { seeds: { keys: [{ hex: 'red', name: 'x' }, { hex: '#112233' }] } } }, previewOf).preview).toBe(preview);
    expect(valueAt(seen.at(-1) ?? {}, 'color.seeds.keys')).toEqual([{ name: 'x' }, { hex: '#112233' }]);
  });

  it('does not report what is only missing because it was left out', () => {
    const { previewOf } = refusing({ 'type.body': 'is a mono family' }, { type: 'type.body' });
    expect(soundPart(brand, previewOf)).toEqual({ preview, problems: [{ path: 'type.body', message: 'is a mono family' }] });
  });

  it('leaves out the setting around one that stays wrong', () => {
    const { previewOf, seen } = refusing({ shape: 'expected a map' });
    expect(soundPart({ shape: 'round', name: 'Sea' }, previewOf)).toEqual({ preview, problems: [{ path: 'shape', message: 'expected a map' }] });
    expect(seen.at(-1)).toEqual({ name: 'Sea' });
  });

  it('shows nothing when the fault names no setting, and stops', () => {
    const seen: Brand[] = [];
    const never = (one: Brand): PreviewResult => {
      seen.push(one);
      return { problems: [{ path: '', message: 'the stock is broken' }] };
    };
    expect(soundPart(brand, never)).toEqual({ problems: [{ path: '', message: 'the stock is broken' }] });
    expect(seen).toHaveLength(1);
  });

  it('gives up after a few rounds on a preview that always finds a new fault', () => {
    let round = 0;
    const always = (): PreviewResult => {
      round += 1;
      return { problems: [{ path: `a.b${round}`, message: 'wrong' }] };
    };
    const { preview: none, problems } = soundPart(brand, always);
    expect(none).toBeUndefined();
    expect(problems).toHaveLength(12);
  });
});
