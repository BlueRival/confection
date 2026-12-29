// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { valueAt } from '../brand-file.ts';
import { useLine } from '../color-uses.ts';
import { find } from './dom.ts';
import { brandNow, button, enter, labeled, openBuilder, press, setPages, stepShown } from './test-page.ts';
import type { Pages } from './test-page.ts';

let pages: Pages;
const stepButtons = (): readonly HTMLElement[] => [...document.querySelectorAll<HTMLElement>('#steps .builder__step')];
const openFile = async (text: string): Promise<void> => {
  const field = find('#file');
  Object.defineProperty(field, 'files', { value: [new File([text], 'brand.json')], configurable: true });
  field.dispatchEvent(new Event('change'));
  await vi.runAllTimersAsync();
};
// A reload of the page: the page is new, and the browser still has what the builder kept in this tab.
const KEPT = 'confection-brand-builder';
const reload = async (kept = sessionStorage.getItem(KEPT) ?? ''): Promise<void> => {
  pages = setPages();
  sessionStorage.setItem(KEPT, kept);
  await openBuilder(pages);
};
const colorRows = (): readonly HTMLElement[] => [...document.querySelectorAll<HTMLElement>('.builder__color')];
const group = (mode: string): HTMLElement =>
  [...document.querySelectorAll<HTMLElement>('.builder__made-group')].find((one) => one.ariaLabel === `${mode} pages`) ?? find('#none');
const box = (mode: string, label: string): HTMLElement => {
  const found = [...group(mode).querySelectorAll<HTMLElement>('.builder__made')].find((one) => one.textContent === label);
  return found ?? find('#none');
};
const editor = (mode: string): HTMLElement => find('.builder__editor', group(mode));
const setMade = async (mode: string, label: string, hex: string): Promise<void> => {
  if (box(mode, label).ariaPressed !== 'true') {
    await press(box(mode, label));
  }
  await enter(find('cf-color-picker', editor(mode)), hex);
};

const list = (label: string): HTMLElement => labeled('cf-select', label);
const families = (label: string): readonly string[] =>
  (Reflect.get(list(label), 'options') as readonly { options: readonly { value: string }[] }[]).flatMap(({ options }) =>
    options.map(({ value }) => value),
  );

const tiles = (setting: string): readonly HTMLInputElement[] => [...document.querySelectorAll<HTMLInputElement>(`input[name="shape.${setting}"]`)];
const pick = async (setting: string, value: string): Promise<void> => {
  const tile = tiles(setting).find((one) => one.value === value) ?? find<HTMLInputElement>('#none');
  tile.checked = true;
  tile.dispatchEvent(new Event('change', { bubbles: true }));
  await vi.runAllTimersAsync();
};

beforeEach(async () => {
  vi.useFakeTimers();
  pages = setPages();
  await openBuilder(pages);
});
afterEach(() => vi.useRealTimers());

describe('the steps', () => {
  it('are four, and the first is on show', () => {
    expect(stepButtons().map((one) => one.textContent)).toEqual(['1Colors', '2Fonts', '3Shape', '4Download']);
    expect(stepButtons().map((one) => one.getAttribute('aria-current'))).toEqual(['step', null, null, null]);
    expect(stepShown().querySelector('h2')?.textContent).toBe('Add your brand colors');
    expect(document.querySelectorAll('.builder__panel:not([hidden])')).toHaveLength(1);
  });

  it('go on with Next and back with Back, and the question of the step takes the focus', async () => {
    await press(button('Next: Fonts'));
    expect(stepShown().id).toBe('step-fonts');
    expect(document.activeElement?.textContent).toBe('Choose your fonts');
    expect(stepButtons().map((one) => one.textContent)).toEqual(['Colors', '2Fonts', '3Shape', '4Download']);
    expect(stepButtons()[0]?.querySelector('.cf-icon-check')).not.toBeNull();
    await press(button('Back', stepShown()));
    expect(stepShown().id).toBe('step-colors');
    expect(stepButtons()[0]?.textContent).toBe('1Colors');
  });

  it('open in any order, and the first has no Back and the last no Next', async () => {
    await press(stepButtons()[3] ?? find('#none'));
    expect(stepShown().id).toBe('step-download');
    expect([...stepShown().querySelectorAll('.builder__foot cf-button')].map((one) => one.textContent)).toEqual(['Back']);
    await press(stepButtons()[0] ?? find('#none'));
    expect([...stepShown().querySelectorAll('.builder__foot cf-button')].map((one) => one.textContent)).toEqual(['Next: Fonts']);
  });

  it('scroll the samples to those of the step', async () => {
    const view = pages.samples.documentElement;
    Object.defineProperty(pages.samples, 'scrollingElement', { value: view, configurable: true });
    vi.spyOn(find('#samples-shapes', pages.samples), 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 700, 10, 10));
    await press(stepButtons()[2] ?? find('#none'));
    expect(view.scrollTop).toBe(676);
  });
});

describe('the colors of the visitor, in the first step', () => {
  it('start with one, which cannot be removed', () => {
    expect(colorRows()).toHaveLength(1);
    expect(find('cf-color-picker', colorRows()[0])).toMatchObject({ label: 'Main color', value: '#2557D6' });
    expect([...(colorRows()[0]?.querySelectorAll<HTMLElement>('cf-button') ?? [])].every((one) => one.hidden)).toBe(true);
  });

  it('get one more, change, and lose one', async () => {
    await press(button('Add a color'));
    expect(colorRows()).toHaveLength(2);
    await enter(find('cf-color-picker', colorRows()[1]), '#aa2233');
    expect(valueAt(brandNow(), 'color.seeds.keys')).toEqual([{ hex: '#2557D6' }, { hex: '#AA2233' }]);
    await press(button('Remove main color'));
    expect(valueAt(brandNow(), 'color.seeds.keys')).toEqual([{ hex: '#AA2233' }]);
    expect(colorRows()).toHaveLength(1);
  });

  it('say under each one what the pages use it for, and why a gray has no use', async () => {
    const hint = (row: number): string => String(Reflect.get(find('cf-color-picker', colorRows()[row]), 'hint'));
    await press(button('Add a color'));
    await press(button('Add a color'));
    expect([hint(0), hint(1), hint(2)]).toEqual([useLine('primary'), useLine('accent'), useLine('unused')]);
    await enter(find('cf-color-picker', colorRows()[2]), '#808080');
    expect(hint(2)).toBe(useLine('no-hue'));
  });

  it('say that buttons and links use the main color of a brand file that lists its color families itself, and nothing for its other colors', async () => {
    await openFile('{"color":{"brand":[{"name":"red","hex":"#AA0000"},{"name":"sea","hex":"#0055AA"}],"families":[]}}');
    expect(colorRows().map((row) => Reflect.get(find('cf-color-picker', row), 'hint'))).toEqual([useLine('primary'), '']);
  });

  it('wait for a color code that is being typed', async () => {
    await enter(find('cf-color-picker', colorRows()[0]), '');
    expect(valueAt(brandNow(), 'color.seeds.keys.0.hex')).toBe('#2557D6');
  });

  it('get a new main color', async () => {
    await press(button('Add a color'));
    await press(button('Set as main color', colorRows()[1]));
    expect(valueAt(brandNow(), 'color.seeds.keys')).toEqual([{ hex: '#F2A33A' }, { hex: '#2557D6' }]);
    expect(find('cf-color-picker', colorRows()[0])).toMatchObject({ value: '#F2A33A' });
  });

  it('are no more than a brand file holds', async () => {
    for (let count = 1; count < 8; count += 1) {
      await press(button('Add a color'));
    }
    expect(colorRows()).toHaveLength(8);
    expect(button('Add a color').hidden).toBe(true);
  });

  it('come from a logo that the visitor chooses', async () => {
    const field = find('input[type="file"]', stepShown());
    const logo = new File(['<svg xmlns="http://www.w3.org/2000/svg"><rect fill="#0B5FA5"/><circle fill="#F2A33A"/></svg>'], 'logo.svg');
    Object.defineProperty(field, 'files', { value: [logo], configurable: true });
    field.dispatchEvent(new Event('change'));
    await vi.runAllTimersAsync();
    expect(colorRows().map((row) => Reflect.get(find('cf-color-picker', row), 'value'))).toEqual(['#F2A33A', '#0B5FA5']);
  });

  it('say why a logo gave no colors', async () => {
    const field = find('input[type="file"]', stepShown());
    Object.defineProperty(field, 'files', { value: [new File(['x'], 'logo.gif')], configurable: true });
    field.dispatchEvent(new Event('change'));
    await vi.runAllTimersAsync();
    expect(find('#problems')).toMatchObject({ hidden: false, heading: 'Cannot read logo colors' });
    expect(colorRows()).toHaveLength(1);
  });

  it('can be changed and not listed in a brand file that lists its color families itself', async () => {
    await openFile('{"color":{"brand":[{"hex":"#AA0000","name":"red"}],"families":[]}}');
    expect(find('.builder__note').textContent).toContain('lists its color families itself');
    expect(button('Add a color').hidden).toBe(true);
    await enter(find('cf-color-picker', colorRows()[0]), '#00AA00');
    expect(valueAt(brandNow(), 'color.brand.0')).toEqual({ hex: '#00AA00', name: 'red' });
  });
});

describe('the colors that confection makes', () => {
  it('are shown for light and for dark pages, each in a box with its name', () => {
    expect([...group('Light').querySelectorAll('.builder__made-item:not([hidden])')]).toHaveLength(17);
    expect(box('Light', 'Page background').ariaLabel).toBe('Page background, #FFFFFF');
    expect(find('.builder__made-color', box('Dark', 'Page background')).style.backgroundColor).toBe('#101216');
    expect(document.querySelectorAll('.builder__made--changed, .builder__warn-tip:not([hidden])')).toHaveLength(0);
  });

  it('open one at a time, under their box, and close again', async () => {
    expect(editor('Light').hidden).toBe(true);
    await press(box('Light', 'Main text'));
    expect(editor('Light').hidden).toBe(false);
    expect(box('Light', 'Main text').closest('li')?.nextElementSibling).toBe(editor('Light'));
    expect(find('cf-color-picker', editor('Light'))).toMatchObject({ label: 'Main text, light pages', value: '#1A1D22' });
    expect(box('Light', 'Main text').ariaPressed).toBe('true');
    await press(box('Light', 'Page background'));
    expect([box('Light', 'Main text').ariaPressed, box('Light', 'Page background').ariaPressed]).toEqual(['false', 'true']);
    await press(button('Close', editor('Light')));
    expect(editor('Light').hidden).toBe(true);
  });

  it('are edited in one panel in the page: the color area stands in it with no popup, and the close button gives the focus back to the box', async () => {
    await press(box('Light', 'Main text'));
    expect(find('cf-color-picker', editor('Light'))).toMatchObject({ inline: true });
    expect(editor('Light').firstElementChild).toBe(button('Close', editor('Light')));
    await press(button('Close', editor('Light')));
    expect([editor('Light').hidden, document.activeElement === box('Light', 'Main text')]).toEqual([true, true]);
  });

  it('are set by the visitor one by one, and the box shows a mark', async () => {
    await setMade('Dark', 'Page background', '#000000');
    expect(valueAt(brandNow(), 'color.palette')).toEqual({ dark: { page: '#000000' } });
    expect(box('Dark', 'Page background').classList.contains('builder__made--changed')).toBe(true);
    expect(box('Dark', 'Page background').ariaLabel).toBe('Page background, #000000, you changed this color');
    expect(box('Light', 'Page background').classList.contains('builder__made--changed')).toBe(false);
  });

  it('are made by confection again on request', async () => {
    expect(button('Restore suggested color', editor('Light')).hidden).toBe(false);
    await setMade('Light', 'Dividing lines', '#AABBCC');
    await press(button('Restore suggested color', editor('Light')));
    expect(valueAt(brandNow(), 'color.palette')).toBeUndefined();
    expect(box('Light', 'Dividing lines').classList.contains('builder__made--changed')).toBe(false);
    expect(button('Restore suggested color', editor('Light')).hidden).toBe(true);
  });

  it('are not marked, and not called colors that the visitor set, when the brand file that the visitor opened states them', async () => {
    await openFile('{"color":{"palette":{"light":{"page":"#30343B","surface":"#FFFFFF"}}}}');
    expect(document.querySelectorAll('.builder__made--changed')).toHaveLength(0);
    expect(box('Light', 'Page background').ariaLabel).toBe('Page background, #30343B');
    const tip = find('cf-tooltip', box('Light', 'Page background').closest('li') ?? document);
    expect(tip).toMatchObject({ hidden: false, text: expect.stringContaining('are hard to read on the page background (#30343B).') });
    expect(String(Reflect.get(tip, 'text'))).not.toContain('you set');
    await press(box('Light', 'Page background'));
    expect(button('Restore suggested color', editor('Light')).hidden).toBe(true);
  });

  it('are marked once the visitor changes one that the opened brand file states, and restoring it gives the color of that file', async () => {
    await openFile('{"color":{"palette":{"light":{"page":"#30343B","surface":"#FFFFFF"}}}}');
    await setMade('Light', 'Page background', '#2A2D33');
    expect([...document.querySelectorAll('.builder__made--changed')].map((one) => one.textContent)).toEqual(['Page background']);
    expect(Reflect.get(find('cf-tooltip', box('Light', 'Page background').closest('li') ?? document), 'text')).toContain('you set (#2A2D33)');
    await press(button('Restore suggested color', editor('Light')));
    expect(valueAt(brandNow(), 'color.palette.light')).toEqual({ page: '#30343B', surface: '#FFFFFF' });
    expect(document.querySelectorAll('.builder__made--changed')).toHaveLength(0);
  });

  it('keep their marks over a reload: the one that the visitor changed has it, and the one of the opened brand file does not', async () => {
    await openFile('{"color":{"palette":{"light":{"page":"#30343B","surface":"#FFFFFF"}}}}');
    await setMade('Light', 'Cards and fields', '#F5F5F5');
    await reload();
    expect([...document.querySelectorAll('.builder__made--changed')].map((one) => one.textContent)).toEqual(['Cards and fields']);
    await press(box('Light', 'Cards and fields'));
    await press(button('Restore suggested color', editor('Light')));
    expect(valueAt(brandNow(), 'color.palette.light')).toEqual({ page: '#30343B', surface: '#FFFFFF' });
  });

  it('have no mark in work that was kept before the builder kept the brand file that the visitor started with', async () => {
    await reload(JSON.stringify({ start: 'new', text: '{"color":{"palette":{"light":{"page":"#30343B"}}}}' }));
    expect(box('Light', 'Page background').ariaLabel).toBe('Page background, #30343B');
    expect(document.querySelectorAll('.builder__made--changed')).toHaveLength(0);
  });

  it('warn when one that the visitor set may not work with the others, in the box and beside the color', async () => {
    await setMade('Light', 'Main text', '#C9CED6');
    const tip = find('cf-tooltip', box('Light', 'Main text').closest('li') ?? document);
    expect(tip.hidden).toBe(false);
    expect(tip).toMatchObject({ text: expect.stringContaining('Main text (#C9CED6) is hard to read on the page background') });
    expect(find('button', tip).ariaLabel).toBe('Main text: hard-to-see text or borders');
    expect(find('.builder__clash', editor('Light'))).toMatchObject({ hidden: false, textContent: Reflect.get(tip, 'text') });
    expect(group('Light').querySelectorAll('cf-tooltip:not([hidden])')).toHaveLength(1);
    await setMade('Light', 'Main text', '#000000');
    expect(tip.hidden).toBe(true);
    expect(find('.builder__clash', editor('Light')).hidden).toBe(true);
  });

  it('open from the warning too', async () => {
    await setMade('Light', 'Main text', '#C9CED6');
    await press(button('Close', editor('Light')));
    await press(find('.builder__warn', box('Light', 'Main text').closest('li') ?? document));
    expect(find('cf-color-picker', editor('Light'))).toMatchObject({ label: 'Main text, light pages' });
  });

  it('state the main buttons together with the text on them', async () => {
    await setMade('Light', 'Text on main buttons', '#000000');
    expect(valueAt(brandNow(), 'color.palette.light')).toEqual({ primary: '#2557D6', onPrimary: '#000000' });
    await press(button('Restore suggested color', editor('Light')));
    expect(valueAt(brandNow(), 'color.palette')).toBeUndefined();
  });

  it('have no box for a color that the brand does not have', async () => {
    await openFile('{"color":{"palette":{"light":{"accent":""}}}}');
    expect(box('Light', 'Accent buttons').closest('li')?.hidden).toBe(true);
  });
});

describe('the fonts, in the second step', () => {
  it('show the fonts of the brand, and each list holds only fonts that work there', () => {
    expect(['Heading font', 'Text font', 'Code font'].map((label) => Reflect.get(list(label), 'value'))).toEqual([
      'Atkinson Hyperlegible Next',
      'Atkinson Hyperlegible Next',
      'Atkinson Hyperlegible Mono',
    ]);
    expect(families('Text font')).not.toContain('Fira Code');
    expect(families('Code font')).toContain('Fira Code');
    expect(families('Code font')).not.toContain('Inter');
    expect(families('Heading font')).toEqual(expect.arrayContaining(['Fira Code', 'Inter']));
  });

  it('change the brand file, and show the font in a sample', async () => {
    await enter(list('Text font'), 'Roboto', 'change');
    expect(valueAt(brandNow(), 'type.body')).toEqual({ family: 'Roboto' });
    expect(find('.builder__font-sample', list('Text font').parentElement ?? document).style.fontFamily).toContain('Roboto');
  });

  it('write all three fonts into a brand file that named none', async () => {
    await openFile('{"name":"Lake"}');
    await enter(list('Heading font'), 'Aleo', 'change');
    expect(valueAt(brandNow(), 'type')).toEqual({ headings: { family: 'Aleo' }, body: { family: 'Inter' }, plain: { family: 'Fira Code' } });
  });
});

describe('the shape, in the third step', () => {
  it('offers each choice once, as a picture with a word, and marks that of the brand', () => {
    expect(tiles('corners').map((one) => one.closest('label')?.textContent)).toEqual(['Square', 'Slightly round', 'Round', 'Very round', 'Roundest']);
    expect(tiles('lines').map((one) => one.closest('label')?.textContent)).toEqual(['Thin', 'Medium', 'Thick']);
    expect(tiles('elevation').map((one) => one.closest('label')?.textContent)).toEqual(['None', 'Faint', 'Strong']);
    expect(
      ['corners', 'lines', 'elevation'].map((setting) =>
        tiles(setting)
          .filter((one) => one.checked)
          .map((one) => one.value),
      ),
    ).toEqual([['4'], ['regular'], ['soft']]);
    expect(document.querySelectorAll('.builder__tile .builder__pic')).toHaveLength(11);
    expect([...document.querySelectorAll('.builder__tiles legend')].map((one) => one.textContent)).toEqual([
      'Corner shape',
      'Line and border thickness',
      'Shadow strength',
    ]);
  });

  it('changes the brand file: the corners as a number, the others as a word', async () => {
    await pick('corners', '16');
    await pick('lines', 'strong');
    await pick('elevation', 'flat');
    expect(valueAt(brandNow(), 'shape')).toEqual({ corners: 16, lines: 'strong', elevation: 'flat' });
    expect(
      tiles('corners')
        .filter((one) => one.checked)
        .map((one) => one.value),
    ).toEqual(['16']);
  });

  it('keeps a value of a brand file that it does not offer, as one more choice', async () => {
    await openFile('{"shape":{"corners":12}}');
    expect(tiles('corners').map((one) => one.value)).toEqual(['0', '4', '8', '16', '24', '12']);
    expect(
      tiles('corners')
        .find((one) => one.checked)
        ?.closest('label')?.textContent,
    ).toBe('12 (from brand file)');
  });
});

describe('the last step', () => {
  it('names the brand, and gives the command with the name of the file', async () => {
    await enter(labeled('cf-text-input', 'Brand name'), 'Blue River');
    expect(valueAt(brandNow(), 'name')).toBe('Blue River');
    expect(find('cf-code-block').textContent).toBe('npx confection build blue-river.json');
  });

  it('leaves out the name when the visitor clears it', async () => {
    await enter(labeled('cf-text-input', 'Brand name'), '');
    expect(valueAt(brandNow(), 'name')).toBeUndefined();
    expect(find('cf-code-block').textContent).toBe('npx confection build brand.json');
  });

  it('opens the guide in a new tab, so the work stays', () => {
    expect(find('#step-download a')).toMatchObject({ target: '_blank', textContent: 'Set up the components in your project' });
  });
});
