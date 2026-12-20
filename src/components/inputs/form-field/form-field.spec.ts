import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './form-field.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './form-field.samples.ts';
import { click, inside, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('form-field', () => {
  it('renders cf-form-field with its defaults', async () => {
    const host = await mount('<cf-form-field></cf-form-field>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const told = (control: Element): (string | null)[] => ['aria-label', 'aria-description', 'aria-invalid'].map((name) => control.getAttribute(name));

describe('what a form field tells a screen reader about the control between its tags', () => {
  it('names, describes and marks the control, and takes that off again when it no longer holds', async () => {
    const host = await mount('<cf-form-field label="Plate" hint="On the card" error="Enter a plate"><div><input></div></cf-form-field>');
    const control = present(host.querySelector('input'));
    expect(told(control)).toEqual(['Plate', 'On the card Error: Enter a plate', 'true']);
    Reflect.set(host, 'error', '');
    await rendered();
    expect(told(control)).toEqual(['Plate', 'On the card', null]);
    host.remove();
    expect(told(control)).toEqual([null, null, null]);
  });

  it('leaves a name and a description that the page gave', async () => {
    const host = await mount('<cf-form-field label="Plate" hint="On the card"><input aria-label="My own" aria-describedby="note"></cf-form-field>');
    expect(told(present(host.querySelector('input')))).toEqual(['My own', null, null]);
  });

  it('names a group as a whole, and not its controls', async () => {
    const host = await mount('<cf-form-field group label="Contact" hint="Choose one" error="Choose a way"><input type="radio"></cf-form-field>');
    const group = inside(host, '[role="group"]');
    expect([group.getAttribute('aria-labelledby'), group.getAttribute('aria-describedby')]).toEqual(['label', 'hint error']);
    expect(told(present(host.querySelector('input')))).toEqual([null, null, null]);
  });

  it('puts the focus in the control on a click on the label, and switches a checkbox or a radio', async () => {
    const text = await mount('<cf-form-field label="Plate"><input></cf-form-field>');
    await click(inside(text, '[part="label"]'));
    expect(document.activeElement).toBe(text.querySelector('input'));
    for (const type of ['checkbox', 'radio']) {
      const box = await mount(`<cf-form-field label="Agree"><input type="${type}"></cf-form-field>`);
      await click(inside(box, '[part="label"]'));
      expect(present(box.querySelector('input')).checked).toBe(true);
    }
  });

  it('names a control that the page puts in later, and leaves the controls alone once it is a group', async () => {
    const host = await mount('<cf-form-field label="Plate" error="Enter a plate"></cf-form-field>');
    host.innerHTML = '<input>';
    await send(inside(host, 'slot'), new Event('slotchange'));
    const control = present(host.querySelector('input'));
    expect(told(control)).toEqual(['Plate', 'Error: Enter a plate', 'true']);
    Reflect.set(host, 'group', true);
    await rendered();
    expect(told(control)).toEqual([null, null, null]);
  });
});

describe('a click on the label of a form field', () => {
  it('moves the focus into the control, and does nothing when there is no control or the field is a group', async () => {
    const host = await mount('<cf-form-field label="Plate"><input></cf-form-field>');
    await click(inside(host, '[part="label"]'));
    expect(document.activeElement).toBe(host.querySelector('input'));
    const empty = await mount('<cf-form-field label="Plate"></cf-form-field>');
    await click(inside(empty, '[part="label"]'));
    expect(document.activeElement).toBe(document.body);
    const group = await mount('<cf-form-field group label="Contact"><input></cf-form-field>');
    await click(inside(group, '[part="label"]'));
    expect(document.activeElement).toBe(document.body);
  });
});

checkContract(import.meta.dirname, samples);
