// The comparison of what the browser gave with what was said. The long test reads the sheet with it, so a comparison that misses a fault would hide it.
import { describe, expect, it } from 'vitest';
import type { Part, Reading } from './heard.ts';
import { saysInOrder, unspoken, wrongKind } from './spoken.ts';

const part = (role: string, name: string, more: Partial<Part> = {}): Part => ({
  role,
  name,
  value: '',
  inside: [],
  checked: '',
  selected: '',
  invalid: '',
  ...more,
});
const reading = (speech: string, ...parts: Part[]): Reading => ({ element: 'sample', sample: 'One', speech, parts });

describe('unspoken', () => {
  it('finds a name that was not said', () => {
    expect(unspoken(reading('Save. button', part('button', 'Save'), part('button', 'Cancel')))).toEqual(['button "Cancel"']);
  });

  it('does not mind the marks and the capitals', () => {
    expect(unspoken(reading('SAVE ,, the file', part('button', 'Save the file')))).toEqual([]);
  });

  it('asks for what is inside a group, and not for the name of the group', () => {
    expect(unspoken(reading('', part('group', 'Size'), part('button', 'Small', { inside: ['group'] })))).toEqual(['button "Small"']);
  });

  it('does not ask for the options of a list', () => {
    expect(unspoken(reading('', part('option', 'East'), part('StaticText', 'West', { inside: ['listbox'] })))).toEqual([]);
  });

  it('asks for the name of a drawing, and not for the texts inside it', () => {
    expect(unspoken(reading('', part('image', 'Map'), part('StaticText', 'North', { inside: ['image'] })))).toEqual(['image "Map"']);
  });

  it('asks for a field with a value, and not for an empty one', () => {
    expect(unspoken(reading('', part('textbox', 'Name', { value: 'Ada' }), part('textbox', 'Age')))).toEqual(['textbox "Name"']);
  });

  it('does not ask for a field whose value is hidden, as a password is', () => {
    expect(unspoken(reading('', part('textbox', 'Password', { value: '\u2022\u2022\u2022' })))).toEqual([]);
  });

  it('does not ask for the name of a radio group inside a group, and asks for it alone', () => {
    const inner = part('radiogroup', 'Half of the day', { inside: ['group'] });
    expect(unspoken(reading('', inner))).toEqual([]);
    expect(unspoken(reading('', part('radiogroup', 'Size')))).toEqual(['radiogroup "Size"']);
  });
});

describe('wrongKind', () => {
  it('finds a button that is said as plain text', () => {
    expect(wrongKind(reading('Save.', part('button', 'Save')))).toEqual(['button "Save" without "button"']);
  });

  it('finds a checkbox that is said in another state', () => {
    const box = part('checkbox', 'Agree', { checked: 'true' });
    expect(wrongKind(reading('Agree. check box not checked', box))).toEqual(['checkbox "Agree" without "check box checked"']);
    expect(wrongKind(reading('Agree. check box checked', box))).toEqual([]);
  });

  it('accepts a name that is said once as text and once as the control', () => {
    expect(wrongKind(reading(`Save. ${'other words '.repeat(9)} Save. button`, part('button', 'Save')))).toEqual([]);
  });

  it('accepts a picture inside a button that is said as the button', () => {
    expect(wrongKind(reading('A barn. button', part('image', 'A barn', { inside: ['button'] })))).toEqual([]);
    expect(wrongKind(reading('A barn.', part('image', 'A barn')))).toEqual(['image "A barn" without "image"']);
  });

  it('leaves a name that was not said to the other check', () => {
    expect(wrongKind(reading('', part('button', 'Save')))).toEqual([]);
  });
});

describe('saysInOrder', () => {
  it('finds the words in their order only', () => {
    expect(saysInOrder('Team. combo box. required', ['Team', 'required'])).toBe(true);
    expect(saysInOrder('Team. combo box. required', ['required', 'Team'])).toBe(false);
  });

  it('does not take a state for its opposite', () => {
    expect(saysInOrder('check box not checked', ['checked'])).toBe(false);
    expect(saysInOrder('check box not checked', ['not checked'])).toBe(true);
    expect(saysInOrder('One not checked. Two checked', ['checked'])).toBe(true);
  });
});
