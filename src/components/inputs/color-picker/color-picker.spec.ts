import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './color-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { allInside, click, enter, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { hexOf, readColor } from './color-picker.helpers.ts';
import { samples } from './color-picker.samples.ts';

interface ColorHost extends HTMLElement {
  value: string;
  open: boolean;
  getProblem(): Promise<string>;
  formResetCallback(): void;
}

const ERROR = '.cf-inline-validation-message';

async function picker(settings: Record<string, SettingValue> = {}): Promise<{ host: ColorHost; input: HTMLInputElement }> {
  const host = await mountElement<ColorHost>('cf-color-picker', { label: 'Label color', ...settings });
  return { host, input: inside<HTMLInputElement>(host, '#control') };
}

// The user leaves the field after typing, so the browser fires a change.
async function commit(input: HTMLInputElement): Promise<void> {
  input.dispatchEvent(new Event('change', { bubbles: true }));
  await rendered();
}

const said = (host: HTMLElement, part: string): string | null => inside(host, `#${part}`).getAttribute('aria-valuetext');

describe('color-picker', () => {
  it('reads every form of a color code, and refuses a text that is no color', () => {
    const codes = ['#36c', '3366CC', ' #3366cc ', '#3366ccff', 'rgb(51, 102, 204)', 'rgb(51 102 204)', 'rgba(20%, 40%, 80%, 1)'];
    expect(codes.map((code) => hexOf(readColor(code) ?? { hue: 0, strength: 0, brightness: 0, opacity: 1 }))).toEqual(codes.map(() => '#3366cc'));
    expect(hexOf(readColor('rgb(51 102 204 / 50%)') ?? { hue: 0, strength: 0, brightness: 0, opacity: 1 })).toBe('#3366cc80');
    const wrong = ['', '#36', '#3366c', 'blue-ish', 'rgb(1, 2)', 'rgb(300, 0, 0)', 'rgb(1, 2, x)', 'rgb(1 2 3 / 2)'];
    expect(wrong.map(readColor)).toEqual(wrong.map(() => null));
  });

  it('gives back every color that it reads', async () => {
    await fc.assert(
      fc.property(fc.integer({ min: 0, max: 0xffffffff }), (n) => {
        const code = `#${n.toString(16).padStart(8, '0')}`;
        const shade = readColor(code);
        expect(shade && hexOf(shade)).toBe(code.replace(/^(.{7})ff$/u, '$1'));
      }),
    );
  });

  it('takes a typed code, sends it with the form, and writes it in full when the user leaves the field', async () => {
    const { host, input } = await picker({ name: 'color' });
    const changes = heard(host, 'change');
    await enter(input, 'rgb(51 102 204)');
    expect([host.value, input.value, internalsOf(host).value]).toEqual(['#3366cc', 'rgb(51 102 204)', '#3366cc']);
    await commit(input);
    expect([input.value, changes.length]).toEqual(['#3366cc', 1]);
  });

  it('refuses a wrong code with a message once the user leaves the field, and keeps the text', async () => {
    const { host, input } = await picker({ value: '#3366cc' });
    await enter(input, '#33zz');
    expect([textsOf(host, ERROR), await host.getProblem()]).toEqual([[], 'Enter a color code, for example #3366cc']);
    await commit(input);
    expect([input.value, host.value, textsOf(host, ERROR).length]).toEqual(['#33zz', '', 1]);
    host.formResetCallback();
    await rendered();
    expect([input.value, textsOf(host, ERROR)]).toEqual(['', []]);
  });

  it('refuses a transparent color, unless it has the slider for the opacity', async () => {
    const plain = await picker();
    await enter(plain.input, '#3366cc80');
    expect([plain.host.value, allInside(plain.host, '#opacity').length]).toEqual(['', 0]);
    const clear = await picker({ opacity: true });
    await enter(clear.input, '#3366cc80');
    expect([clear.host.value, said(clear.host, 'opacity')]).toEqual(['#3366cc80', '50%']);
  });

  it('moves the color with the arrow keys, and focuses the direction that moved', async () => {
    const { host } = await picker({ value: '#3366cc', open: true });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    expect([said(host, 'strength'), said(host, 'brightness'), said(host, 'hue')]).toEqual(['75%', '80%', '220°']);
    await press(inside(host, '#strength'), 'ArrowUp');
    expect([said(host, 'brightness'), host.shadowRoot?.activeElement?.id]).toEqual(['81%', 'brightness']);
    await press(inside(host, '#brightness'), ['ArrowLeft', 'Tab']);
    expect([said(host, 'strength'), host.shadowRoot?.activeElement?.id]).toEqual(['74%', 'strength']);
    expect([inputs.length, changes.length]).toEqual([2, 2]);
  });

  it('keeps the hue while the color is gray or black', async () => {
    const { host } = await picker({ value: '#3366cc', open: true });
    const strength = inside<HTMLInputElement>(host, '#strength');
    await enter(strength, '0');
    expect([host.value, said(host, 'hue')]).toEqual(['#cccccc', '220°']);
    await enter(strength, '75');
    expect(host.value).toBe('#3366cc');
  });

  it('keeps the hue when the page sets the gray that the field just gave, in other letters too', async () => {
    const { host, input } = await picker({ value: '#3366cc', open: true });
    const show = async (value: string): Promise<void> => {
      host.value = value;
      await rendered();
    };
    await enter(inside<HTMLInputElement>(host, '#strength'), '0');
    expect([host.value, said(host, 'hue')]).toEqual(['#cccccc', '220°']);
    // A page that holds the color in one place writes each value back, as a form with one state does.
    await show('#CCCCCC');
    expect([input.value, said(host, 'hue'), said(host, 'strength')]).toEqual(['#CCCCCC', '220°', '0%']);
    await enter(inside<HTMLInputElement>(host, '#brightness'), '0');
    await show('#000');
    expect([input.value, said(host, 'hue')]).toEqual(['#000', '220°']);
    // Another color is another hue.
    await show('#00ff00');
    expect(said(host, 'hue')).toBe('120°');
  });

  it('sets the hue with its slider', async () => {
    const { host } = await picker({ value: '#ff0000', open: true });
    await enter(inside<HTMLInputElement>(host, '#hue'), '120');
    expect([host.value, said(host, 'hue')]).toEqual(['#00ff00', '120°']);
  });

  it('chooses one of the colors, says which one is chosen, and passes over a code that it cannot read', async () => {
    const colors = [
      { value: '#C62828', label: 'Brick red' },
      { value: 'oops', label: 'Nothing' },
    ];
    const { host } = await picker({ colors, open: true });
    const [red, wrong] = allInside(host, '[part="choice"]');
    await click(red ?? host);
    await click(wrong ?? host);
    expect([host.value, red?.getAttribute('aria-pressed'), wrong?.getAttribute('aria-pressed')]).toEqual(['#c62828', 'true', 'false']);
  });

  it('opens with Alt and Arrow Down, closes with Escape, and gives the focus back to the button', async () => {
    const { host, input } = await picker();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', altKey: true, bubbles: true }));
    await rendered();
    expect([host.open, host.shadowRoot?.activeElement?.id, host.value]).toEqual([true, 'strength', '']);
    await press(inside(host, '#strength'), 'Escape');
    expect([host.open, host.shadowRoot?.activeElement === inside(host, '[part="button"]')]).toEqual([false, true]);
    await click(inside(host, '[part="button"]'));
    expect(host.open).toBe(true);
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true, composed: true }));
    await rendered();
    expect(host.open).toBe(false);
  });

  it('with inline, shows the area and the sliders in the page: no button, no popup, and nothing to open', async () => {
    const { host, input } = await picker({ value: '#ff0000', inline: true });
    const panel = inside(host, '#popup');
    expect([panel.getAttribute('role'), panel.getAttribute('aria-label'), allInside(host, '[part="button"]').length]).toEqual([
      'group',
      'Choose color',
      0,
    ]);
    expect(inside(host, '.cf-date-picker').classList.contains('cf-color-picker--inline')).toBe(true);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', altKey: true, bubbles: true }));
    await rendered();
    expect(host.open).toBe(false);
    await enter(inside<HTMLInputElement>(host, '#hue'), '120');
    expect([host.value, inside(host, '[part="sample"] .cf-color-picker__fill').style.background]).toEqual(['#00ff00', '#00ff00']);
  });

  it('stays closed while it is disabled, and asks for a color that is required', async () => {
    const { host } = await picker({ disabled: true });
    await click(inside(host, '[part="button"]'));
    expect(host.open).toBe(false);
    const empty = await picker({ required: true });
    const { validity, validationMessage } = internalsOf(empty.host);
    expect([validity, validationMessage]).toEqual([{ valueMissing: true }, 'Enter a color']);
  });

  it('goes back to the color of the page when the form is reset', async () => {
    const host = await mount<ColorHost>('<cf-color-picker label="Color" value="#3366cc"></cf-color-picker>');
    const input = inside<HTMLInputElement>(host, '#control');
    await enter(input, '#fff');
    host.formResetCallback();
    await rendered();
    expect([host.value, input.value, said(host, 'hue')]).toEqual(['#3366cc', '#3366cc', '220°']);
  });
});

checkContract(import.meta.dirname, samples);
