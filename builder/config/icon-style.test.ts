import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { STOCK_FOLDER } from '../pipeline/stock-folder.ts';
import { iconStyleOf, iconStyleTokens, iconStyleWords, parseIconTable } from './icon-style.ts';

const STOCK = z.record(z.string(), z.json()).parse(JSON.parse(fs.readFileSync(path.join(STOCK_FOLDER, 'icon-style.json'), 'utf8')));
const table = parseIconTable(STOCK);
const steps = z.array(z.record(z.string(), z.json())).parse(STOCK['corners']);
const LINES = ['fine', 'regular', 'strong'] as const;
const CORNERS = [0, 2, 4, 8, 12, 16, 24];

describe('the icon style file', () => {
  it('is refused when square corners have no step', () => {
    expect(() => parseIconTable({ ...STOCK, corners: steps.slice(1) })).toThrow('the first step of corners starts at 2, not at 0');
  });

  it('is refused when its steps are not in rising order', () => {
    expect(() => parseIconTable({ ...STOCK, corners: [...steps.slice(0, 1), ...steps.slice(2, 3), ...steps.slice(1, 2)] })).toThrow(
      'the steps of corners are not in rising order: 0, 4, 2',
    );
  });

  it('is refused when a step starts where the one before it starts', () => {
    expect(() => parseIconTable({ ...STOCK, corners: [...steps.slice(0, 1), ...steps.slice(0, 1)] })).toThrow(
      'the steps of corners are not in rising order: 0, 0',
    );
  });

  it('is refused when a choice of lines has no thickness', () => {
    expect(() => parseIconTable({ ...STOCK, strokeWidth: { fine: 1, regular: 2 } })).toThrow('strokeWidth');
  });
});

describe('the style of the icons of a brand', () => {
  it('has thicker lines for each thicker choice of lines, with a step that a person sees at the size of an icon', () => {
    const widths = LINES.map((lines) => iconStyleOf({ corners: 4, lines }, table).strokeWidth);
    expect(widths).toEqual(widths.toSorted((a, b) => a - b));
    expect(Number(widths[2]) / Number(widths[0])).toBeGreaterThanOrEqual(2);
  });

  it('has square ends, pointed joins, square dots and no rounding for square corners', () => {
    expect(iconStyleOf({ corners: 0, lines: 'regular' }, table)).toEqual({
      strokeWidth: 2,
      lineCap: 'square',
      lineJoin: 'miter',
      cornerRadius: 0,
      dotCap: 'square',
    });
  });

  it.each(CORNERS.slice(1))('has round ends, round joins and round dots for corners of %s', (corners) => {
    const { lineCap, lineJoin, dotCap } = iconStyleOf({ corners, lines: 'regular' }, table);
    expect([lineCap, lineJoin, dotCap]).toEqual(['round', 'round', 'round']);
  });

  it('never rounds its rectangles less for a rounder brand, and rounds them most for the roundest', () => {
    const radii = CORNERS.map((corners) => iconStyleOf({ corners, lines: 'regular' }, table).cornerRadius);
    expect(radii).toEqual(radii.toSorted((a, b) => a - b));
    expect([radii[0], radii.at(-1)]).toEqual([0, 3]);
  });

  it('takes the step before for corners between two steps', () => {
    expect(iconStyleOf({ corners: 7, lines: 'regular' }, table).cornerRadius).toBe(iconStyleOf({ corners: 4, lines: 'regular' }, table).cornerRadius);
  });

  it('stops at corners below zero, which no step holds', () => {
    expect(() => iconStyleOf({ corners: -1, lines: 'regular' }, table)).toThrow('shape.corners: the icons have no drawing for corners of -1');
  });

  it('does not change its ends with the lines, nor its thickness with the corners', () => {
    const fine = iconStyleOf({ corners: 0, lines: 'fine' }, table);
    const strong = iconStyleOf({ corners: 0, lines: 'strong' }, table);
    expect({ ...fine, strokeWidth: 0 }).toEqual({ ...strong, strokeWidth: 0 });
    expect(iconStyleOf({ corners: 24, lines: 'fine' }, table).strokeWidth).toBe(fine.strokeWidth);
  });
});

describe('the tokens and the words of a style', () => {
  const style = iconStyleOf({ corners: 0, lines: 'strong' }, table);

  it('are the token group icon, with the description of each token', () => {
    expect(iconStyleTokens(style, table).icon).toEqual({
      'stroke-width': {
        $type: 'dimension',
        $value: { value: 2.5, unit: 'px' },
        $description: 'Line thickness of every icon, at the standard icon size.',
      },
      'line-cap': { $type: 'string', $value: 'square', $description: 'How the ends of the lines of every icon are shaped.' },
      'line-join': { $type: 'string', $value: 'miter', $description: 'How the corners where icon lines meet are shaped.' },
      'corner-radius': {
        $type: 'dimension',
        $value: { value: 0, unit: 'px' },
        $description: 'Rounding of the corners of rectangles drawn in icons.',
      },
      'dot-cap': { $type: 'string', $value: 'square', $description: 'How the dots in icons are shaped.' },
    });
  });

  it('are the words a reader says for the ends and the joins', () => {
    expect(iconStyleWords(style, table)).toEqual({ strokeWidth: '2.5', lineCap: 'square', lineJoin: 'pointed', cornerRadius: '0' });
  });
});
