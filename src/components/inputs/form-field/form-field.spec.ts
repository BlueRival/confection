import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './form-field.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './form-field.samples.ts';
import { click, inside } from '../../../../spec-support/user.ts';

describe('form-field', () => {
  it('renders bx-form-field with its defaults', async () => {
    const host = await mount('<bx-form-field></bx-form-field>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const told = (control: Element): (string | null)[] => ['aria-label', 'aria-description', 'aria-invalid'].map((name) => control.getAttribute(name));

describe('what a form field tells a screen reader about the control between its tags', () => {
  it('names, describes and marks the control, and takes that off again when it no longer holds', async () => {
    const host = await mount('<bx-form-field label="Plate" hint="On the card" error="Enter a plate"><div><input></div></bx-form-field>');
    const control = host.querySelector('input')!;
    expect(told(control)).toEqual(['Plate', 'On the card Error: Enter a plate', 'true']);
    Reflect.set(host, 'error', '');
    await rendered();
    expect(told(control)).toEqual(['Plate', 'On the card', null]);
    host.remove();
    expect(told(control)).toEqual([null, null, null]);
  });

  it('leaves a name and a description that the page gave', async () => {
    const host = await mount('<bx-form-field label="Plate" hint="On the card"><input aria-label="My own" aria-describedby="note"></bx-form-field>');
    expect(told(host.querySelector('input')!)).toEqual(['My own', null, null]);
  });

  it('names a group as a whole, and not its controls', async () => {
    const host = await mount('<bx-form-field group label="Contact" hint="Choose one" error="Choose a way"><input type="radio"></bx-form-field>');
    const group = inside(host, '[role="group"]');
    expect([group.getAttribute('aria-labelledby'), group.getAttribute('aria-describedby')]).toEqual(['label', 'hint error']);
    expect(told(host.querySelector('input')!)).toEqual([null, null, null]);
  });

  it('puts the focus in the control on a click on the label, and switches a checkbox or a radio', async () => {
    const text = await mount('<bx-form-field label="Plate"><input></bx-form-field>');
    await click(inside(text, '[part="label"]'));
    expect(document.activeElement).toBe(text.querySelector('input'));
    for (const type of ['checkbox', 'radio']) {
      const box = await mount(`<bx-form-field label="Agree"><input type="${type}"></bx-form-field>`);
      await click(inside(box, '[part="label"]'));
      expect(box.querySelector('input')!.checked).toBe(true);
    }
  });
});

checkContract(import.meta.dirname, samples);
