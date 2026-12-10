import { describe, expect, it } from 'vitest';
import { ICON_PATHS } from './icon-paths.ts';
import { ICON_TERMS } from './icon-terms.ts';

const SVG = 'http://www.w3.org/2000/svg';

// The shapes of an icon, as the elements they are inside an svg element.
function shapesOf(markup: string): Element[] {
  const svg = document.createElementNS(SVG, 'svg');
  svg.innerHTML = markup;
  return [...svg.children];
}

describe('the icons', () => {
  it('each have one or more shapes', () => {
    expect(Object.entries(ICON_PATHS).filter(([, markup]) => shapesOf(markup).length === 0).map(([name]) => name)).toEqual([]);
  });

  it('each have search terms, and no terms are for an icon that is not there', () => {
    expect(Object.keys(ICON_TERMS).sort()).toEqual(Object.keys(ICON_PATHS).sort());
  });
});
