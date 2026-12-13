import { describe, expect, it } from 'vitest';
import { contrast } from './color.ts';
import { statesOf } from './color-states.ts';

// A gray ramp, from light to dark, with steps that are easy to follow.
const GRAYS = ['#F1F1F1', '#E5E5E5', '#C5C5C5', '#AAAAAA', '#8E8E8E', '#767676', '#5D5D5D', '#454545', '#303030', '#1D1D1D', '#121212'];
const always = (): boolean => true;
const underWhite = (hex: string): boolean => contrast('#FFFFFF', hex) >= 4.5;

describe('the hover and pressed colors of a fill', () => {
  it.each([
    { name: 'are the next two darker colors of the ramp', rest: '#5D5D5D', first: 'darker', states: ['#454545', '#303030'] },
    { name: 'are the next two lighter colors where the theme asks for lighter', rest: '#AAAAAA', first: 'lighter', states: ['#C5C5C5', '#E5E5E5'] },
    { name: 'leave out a color that looks the same as the fill', rest: '#5A5A5A', first: 'darker', states: ['#454545', '#303030'] },
    { name: 'turn lighter on a fill that is nearly black', rest: '#0A0A0A', first: 'darker', states: ['#303030', '#454545'] },
    { name: 'turn darker on a fill that is nearly white', rest: '#FAFAFA', first: 'lighter', states: ['#E5E5E5', '#C5C5C5'] },
  ] as const)('$name', ({ rest, first, states }) => {
    expect(statesOf(rest, GRAYS, { first, fits: always })).toEqual(states);
  });

  it('are only colors that the text of the fill can be read on, so they go the other way where one side is too light', () => {
    expect(statesOf('#707070', GRAYS, { first: 'lighter', fits: underWhite })).toEqual(['#5D5D5D', '#454545']);
  });

  it('are nothing when neither side has two colors that fit', () => {
    expect(statesOf('#5D5D5D', GRAYS, { first: 'darker', fits: () => false })).toBeNull();
  });
});
