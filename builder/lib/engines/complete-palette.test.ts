import { describe, expect, it } from 'vitest';
import { contrast } from './color.ts';
import { completePalette } from './complete-palette.ts';

const DEFAULTS = {
  light: { surface: '#FFFFFF', text: '#1B1D22', other: '#F5F6F8' },
  dark: { surface: '#1B1D22', text: '#F5F6F8', other: '#1B1D22' },
};
const light = (stated: Parameters<typeof completePalette>[0]) => completePalette(stated, DEFAULTS.light);
const dark = (stated: Parameters<typeof completePalette>[0]) => completePalette(stated, DEFAULTS.dark);

describe('a palette that a brand states in part', () => {
  it('stays empty when nothing is stated, so every color comes from the brand colors', () => {
    expect(light({})).toEqual({});
  });

  it('keeps every color that is stated', () => {
    const stated = { page: '#FFF8E7', surface: '#FFFDF7', text: '#3B2F1E', line: '#E3D9C4', primary: '#B5532A' };
    expect(light(stated)).toMatchObject(stated);
  });

  it('makes lines, outlines, muted text and quiet areas from the text and the surface', () => {
    const { mutedText = '', outline = '', line = '', quiet = '' } = light({ surface: '#FFFDF7', text: '#3B2F1E' });
    expect(contrast(mutedText, '#FFFDF7')).toBeGreaterThanOrEqual(4.5);
    expect(contrast(mutedText, quiet)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(outline, '#FFFDF7')).toBeGreaterThanOrEqual(3);
    expect(contrast(line, '#FFFDF7')).toBeLessThan(contrast(outline, '#FFFDF7'));
    expect(contrast(quiet, '#FFFDF7')).toBeLessThan(contrast(line, '#FFFDF7'));
  });

  it('puts light text on a dark surface in the light theme too', () => {
    const { surface = '', text = '' } = light({ page: '#20242C' });
    expect(contrast(text, surface)).toBeGreaterThan(7);
  });

  it('lifts surfaces and menus off a dark page', () => {
    const { surface = '', raised = '' } = dark({ page: '#0B1020' });
    const onBlack = ['#0B1020', surface, raised].map((hex) => contrast(hex, '#000000'));
    expect(onBlack).toEqual(onBlack.toSorted((one, other) => one - other));
    expect(new Set(onBlack).size).toBe(3);
  });

  it('makes the selected background from the main color', () => {
    const { selected = '' } = light({ primary: '#B5532A' });
    expect(selected).not.toBe('#FFFFFF');
    expect(contrast(DEFAULTS.light.text, selected)).toBeGreaterThan(4.5);
    expect(light({ page: '#FFFFFF' }).selected).toBeUndefined();
  });
});
