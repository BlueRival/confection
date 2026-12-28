// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Brand } from '../brand-file.ts';
import { NEW_BRAND } from '../color-source.ts';
import type { Control, View } from './control.ts';
import { makeForm } from './form.ts';

const handlers = { change: vi.fn(), source: vi.fn(), logo: vi.fn() };
const viewOf = (brand: Brand, problems: View['problems'] = new Map()): View => ({
  brand,
  problems,
  colors: ['#2557D6', '#B8860B'],
  fonts: [{ family: 'Inter', kind: 'Sans serif', mono: false, css: '"Inter", sans-serif' }],
  palette: { light: { page: '#FFFFFF' }, dark: {} },
});
let form: Control;
const field = (label: string): HTMLElement => {
  const found = [...form.element.querySelectorAll<HTMLElement>('*')].find((element) => Reflect.get(element, 'label') === label);
  if (found === undefined) {
    throw new Error(`The form has no field ${label}.`);
  }
  return found;
};
const labels = (): string[] => [...form.element.querySelectorAll('*')].map((element) => String(Reflect.get(element, 'label') ?? '')).filter(Boolean);
const enter = (label: string, event: string, values: object): void => {
  Object.assign(field(label), values).dispatchEvent(new Event(event));
};

beforeEach(() => {
  vi.clearAllMocks();
  form = makeForm(handlers);
  form.show(viewOf(NEW_BRAND));
});

describe('the form of the brand builder', () => {
  it('shows the settings of the brand file, and what holds for the others', () => {
    expect(field('Color')).toMatchObject({ value: '#2557D6' });
    expect(field('Line thickness')).toMatchObject({ value: 'regular' });
    expect(field('Gray hue')).toMatchObject({ value: 'unset' });
    expect(field('Page')).toMatchObject({ value: '', hint: 'Background behind the page content. Now #FFFFFF.' });
  });

  it.each([
    ['a color while it is mixed', 'Color', 'input', { value: '#0b2545' }, 'color.seeds.keys.0.hex', '#0B2545'],
    ['a color that is taken away', 'Page', 'change', { value: '' }, 'color.palette.light.page', undefined],
    ['a text', 'Brand name', 'input', { value: 'Harbor' }, 'name', 'Harbor'],
    ['an option', 'Icon style', 'change', { value: 'bold' }, 'type.iconStyle', 'bold'],
    ['an option for a setting that is left out', 'Icon style', 'change', { value: 'unset' }, 'type.iconStyle', undefined],
    ['a step that is a number', 'Card corner radius (px)', 'change', { value: '16' }, 'shape.corners', 16],
    ['a step that is a word', 'Line thickness', 'change', { value: 'fine' }, 'shape.lines', 'fine'],
  ])('changes %s', (_, label, event, values, path, value) => {
    enter(label, event, values);
    expect(handlers.change).toHaveBeenCalledExactlyOnceWith(path, value);
  });

  it('waits for the rest of a color code that is being typed', () => {
    enter('Color', 'input', { value: '' });
    expect(handlers.change).not.toHaveBeenCalled();
  });

  it('shows a problem at its field', () => {
    form.show(viewOf(NEW_BRAND, new Map([['color.seeds.keys.0.hex', 'Fill in this setting.']])));
    expect(field('Color')).toMatchObject({ error: 'Fill in this setting.' });
  });

  it('keeps its fields while the settings change, and draws them anew for another list', () => {
    const before = field('Color');
    form.show(viewOf({ ...NEW_BRAND, name: 'Other' }));
    expect(field('Color')).toBe(before);
    form.show(viewOf({ ...NEW_BRAND, color: { seeds: { from: 'keys', keys: [{ hex: '#111111' }, { hex: '#222222' }] } } }));
    expect(labels().filter((label) => label === 'Color')).toHaveLength(2);
  });

  it('adds, removes and moves the brand colors', () => {
    const two = [{ hex: '#111111' }, { hex: '#222222' }];
    form.show(viewOf({ color: { seeds: { from: 'keys', keys: two } } }));
    field('Move brand color 2 up').click();
    field('Remove brand color 1').click();
    [...form.element.querySelectorAll<HTMLElement>('cf-button')].find(({ textContent }) => textContent === 'Add a brand color')?.click();
    expect(handlers.change.mock.calls).toEqual([
      ['color.seeds.keys', two.toReversed()],
      ['color.seeds.keys', two.slice(1)],
      ['color.seeds.keys', [...two, {}]],
    ]);
  });

  it('gives the way the colors are chosen, and the logo that they come from', () => {
    enter('Where the colors come from', 'change', { value: 'logo' });
    expect(handlers.source).toHaveBeenCalledExactlyOnceWith('logo');
    form.show(viewOf({ color: { seeds: { from: 'logo', logo: './logo.svg' } } }));
    const file = new File(['<svg/>'], 'logo.svg');
    enter('Logo', 'change', { files: [file] });
    expect(handlers.logo).toHaveBeenCalledExactlyOnceWith(file);
    expect(labels()).not.toContain('Add a brand color');
  });
});
