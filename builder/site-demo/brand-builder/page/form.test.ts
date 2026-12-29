// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Brand } from '../brand-file.ts';
import { valueAt } from '../brand-file.ts';
import { NEW_BRAND } from '../color-source.ts';
import type { Control, View } from './control.ts';
import { makeForm } from './form.ts';

const handlers = { change: vi.fn(), replace: vi.fn<(brand: Brand) => void>(), source: vi.fn(), logo: vi.fn(), tab: vi.fn() };
const viewOf = (brand: Brand, problems: View['problems'] = new Map()): View => ({
  brand,
  problems,
  colors: ['#2557D6', '#B8860B'],
  fonts: [{ family: 'Inter', kind: 'Sans serif', mono: false, css: '"Inter", sans-serif' }],
  palette: { light: { page: '#FFFFFF' }, dark: {} },
  uses: new Map([['#2557D6', ['Main brand color', 'Main buttons', 'Links']]]),
  strips: { second: [], main: ['#E8EEFF', '#2557D6'], grays: ['#F2F2F4'] },
  ways: {
    triadic: [
      { name: 'purple', hex: '#703FCA' },
      { name: 'teal', hex: '#006F7A' },
    ],
  },
});
const withHarmony = (harmony: string): Brand => ({ color: { seeds: { from: 'keys', keys: [{ hex: '#2557D6' }] }, harmony } });
const lastBrand = (): Brand => handlers.replace.mock.lastCall?.[0] ?? {};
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
    expect(field('Color 1')).toMatchObject({ value: '#2557D6' });
    expect(field('Line thickness')).toMatchObject({ value: 'regular' });
    expect(field('Grays')).toMatchObject({ value: 'unset' });
    expect(field('Page')).toMatchObject({ value: '', hint: 'Background behind the page content. Now #FFFFFF.' });
  });

  it.each([
    ['a color while it is mixed', 'Page', 'input', { value: '#0b2545' }, 'color.palette.light.page', '#0B2545'],
    ['a color that is taken away', 'Page', 'change', { value: '' }, 'color.palette.light.page', undefined],
    ['a text', 'Brand name', 'input', { value: 'Harbor' }, 'name', 'Harbor'],
    ['an option', 'Icon style', 'change', { value: 'bold' }, 'type.iconStyle', 'bold'],
    ['an option for a setting that is left out', 'Icon style', 'change', { value: 'unset' }, 'type.iconStyle', undefined],
    ['a step that is a number', 'Corner roundness (px)', 'change', { value: '16' }, 'shape.corners', 16],
    ['a step that is a word', 'Line thickness', 'change', { value: 'fine' }, 'shape.lines', 'fine'],
  ])('changes %s', (_, label, event, values, path, value) => {
    enter(label, event, values);
    expect(handlers.change).toHaveBeenCalledExactlyOnceWith(path, value);
  });

  it('waits for the rest of a color code that is being typed', () => {
    enter('Page', 'input', { value: '' });
    enter('Color 1', 'input', { value: '' });
    expect(handlers.change).not.toHaveBeenCalled();
    expect(handlers.replace).not.toHaveBeenCalled();
  });

  it('shows a problem at its field', () => {
    form.show(viewOf(NEW_BRAND, new Map([['color.seeds.keys.0.hex', 'Fill in this setting.']])));
    expect(field('Color 1')).toMatchObject({ error: 'Fill in this setting.' });
  });

  it('keeps its fields while the settings change', () => {
    const before = [field('Color 1'), field('Line thickness')];
    form.show(viewOf({ ...NEW_BRAND, name: 'Other' }));
    expect([field('Color 1'), field('Line thickness')]).toEqual(before);
  });

  it('says what the selected choice does', () => {
    const calm = field('Grays');
    const before = String(Reflect.get(calm, 'hint'));
    form.show(viewOf({ ...NEW_BRAND, color: { seeds: { from: 'keys', keys: [{ hex: '#2557D6' }] }, neutral: { tint: 'none' } } }));
    expect(before).toContain('suits most brands');
    expect(String(Reflect.get(calm, 'hint'))).toContain('No color at all');
    expect(field('Color in the grays').hidden).toBe(true);
  });

  it('says which tab the visitor chose', () => {
    Object.assign(form.element, { selected: 3 }).dispatchEvent(new Event('cf-tab-change'));
    expect(handlers.tab).toHaveBeenCalledExactlyOnceWith('shapes');
  });

  it('explains a word at a button beside it', () => {
    const help = field('What does "Second color" mean?').closest('cf-popover');
    expect(help).toMatchObject({ heading: 'Second color' });
    expect(help?.textContent).toContain('color wheel');
  });

  it('asks which way around the color wheel only when the two ways differ', () => {
    form.show(viewOf(withHarmony('complementary')));
    expect(field('Which second color do you prefer?').hidden).toBe(true);
    form.show(viewOf(withHarmony('triadic')));
    enter('Which second color do you prefer?', 'change', { value: 'counterclockwise' });
    expect(handlers.change).toHaveBeenCalledExactlyOnceWith('color.harmonySide', 'counterclockwise');
  });

  it('adds, removes and moves the brand colors of the list', () => {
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
});

const answer = (label: string, event: string, value: string): void => {
  enter(label, event, { value });
  form.show(viewOf(lastBrand()));
};

describe('the questions about color', () => {
  const COUNT = 'How many colors do you want to enter?';
  it('show as many colors as the visitor asks for, each with a purpose', () => {
    answer(COUNT, 'change', '3');
    expect(field(COUNT)).toMatchObject({ value: '3' });
    expect(['1', '2', '3'].map((number) => String(Reflect.get(field(`What is color ${number} for?`), 'value')))).toEqual(['main', 'second', 'page']);
    expect(labels()).not.toContain('Color 4');
    field('Remove color 2').click();
    expect(valueAt(lastBrand(), 'color.seeds.keys')).toEqual([{ hex: '#2557D6' }]);
  });

  it('keep the rows where they are when two colors swap their purposes', () => {
    answer(COUNT, 'change', '2');
    answer('Color 2', 'input', '#b8860b');
    answer('What is color 2 for?', 'change', 'main');
    expect(field('Color 1')).toMatchObject({ value: '#2557D6' });
    expect(field('What is color 1 for?')).toMatchObject({ value: 'second' });
    expect(valueAt(lastBrand(), 'color')).toEqual({
      seeds: { from: 'keys', keys: [{ hex: '#B8860B' }, { hex: '#2557D6' }] },
      roles: { accent: 'seed:2' },
    });
  });

  it('say what becomes of a color', () => {
    expect(form.element.textContent).toContain('Used for: main buttons, links.');
    form.show({ ...viewOf({ color: { seeds: { from: 'keys', keys: [{ hex: '#FFD600' }] } } }), uses: new Map([['#6F5C00', ['Links']]]) });
    expect(form.element.textContent).toContain('Links use #6F5C00');
    answer(COUNT, 'change', '2');
    answer('Color 2', 'input', '#666666');
    expect(form.element.textContent).toContain('too close to gray');
  });

  it('take the colors of a logo', () => {
    enter('Where do your colors come from?', 'change', { value: 'logo' });
    expect(handlers.source).toHaveBeenCalledExactlyOnceWith('logo');
    form.show(viewOf({ color: { seeds: { from: 'logo', logo: './logo.svg' } } }));
    const file = new File(['<svg/>'], 'logo.svg');
    enter('Your logo', 'change', { files: [file] });
    expect(handlers.logo).toHaveBeenCalledExactlyOnceWith(file);
    expect(field('Your logo').hidden).toBe(false);
  });

  it('lead from a list of color families to a few brand colors', () => {
    form.show(viewOf({ color: { families: [{ name: 'sea', anchor: '#0B2545' }], neutral: { name: 'sea' } } }));
    [...form.element.querySelectorAll<HTMLElement>('cf-button')]
      .find(({ textContent }) => textContent === 'Start from brand colors instead')
      ?.click();
    expect(handlers.source).toHaveBeenCalledExactlyOnceWith('keys');
  });

  it('let the visitor state the colors another way', () => {
    enter('How the brand file states your colors', 'change', { value: 'exact' });
    expect(handlers.source).toHaveBeenCalledExactlyOnceWith('exact');
  });
});
