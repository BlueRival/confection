import { describe, expect, it } from 'vitest';
import { ICON_PATHS } from './icon-paths.ts';
import { ICON_TERMS, searchIcons } from './icon-terms.ts';

const SVG = 'http://www.w3.org/2000/svg';

// The shapes of an icon, as the elements they are inside an svg element.
function shapesOf(markup: string): Element[] {
  const svg = document.createElementNS(SVG, 'svg');
  svg.innerHTML = markup;
  return [...svg.children];
}

describe('the icons', () => {
  it('each have one or more shapes', () => {
    expect(
      Object.entries(ICON_PATHS)
        .filter(([, markup]) => shapesOf(markup).length === 0)
        .map(([name]) => name),
    ).toEqual([]);
  });

  it('each have search terms, and no terms are for an icon that is not there', () => {
    expect(Object.keys(ICON_TERMS).toSorted()).toEqual(Object.keys(ICON_PATHS).toSorted());
  });
});

describe('the search for an icon', () => {
  const terms = {
    trash: ['delete', 'garbage bin'],
    'arrow-left': ['back', 'previous'],
    'arrow-up': ['go back to top'],
    archive: ['backup'],
    copy: ['duplicate'],
    x: ['close', 'delete'],
  };
  const names = Object.keys(terms);
  const found = (query: string | null): string[] => searchIcons(query, names, terms);

  it('gives every icon for an empty query, and none for a word that no icon has', () => {
    expect(found(' ')).toEqual(names);
    expect(found(null)).toEqual(names);
    expect(found('zebra')).toEqual([]);
  });

  it('finds an icon by a term, in another form of the word and in capitals', () => {
    expect(found('Deleting')).toEqual(['trash', 'x']);
    expect(found('copies')).toEqual(['copy']);
    expect(found('arrows')).toEqual(['arrow-left', 'arrow-up']);
  });

  it('puts a term that is the query before one that holds it, and that before one that starts with it', () => {
    expect(found('back')).toEqual(['arrow-left', 'arrow-up', 'archive']);
  });

  it('wants every word of the query, and puts a name before a term', () => {
    expect(found('back arrow')).toEqual(['arrow-left', 'arrow-up']);
    expect(found('garbage arrow')).toEqual([]);
    expect(searchIcons('close', ['x', 'close'], { x: ['close'], close: ['x'] })).toEqual(['close', 'x']);
  });

  it('puts an icon whose name holds a word of the query before one whose term is the whole query', () => {
    expect(searchIcons('back arrow', ['undo', 'arrow-up'], { undo: ['back arrow'], 'arrow-up': ['go back to top'] })).toEqual(['arrow-up', 'undo']);
  });

  it('takes one letter as a whole word only, and a sign of a pattern as text', () => {
    expect(found('x')).toEqual(['x']);
    expect(found('b')).toEqual([]);
    expect(found('.*')).toEqual([]);
  });

  it('finds the usual words in the icons of the library', () => {
    expect(searchIcons('delete')).toContain('trash');
  });
});
