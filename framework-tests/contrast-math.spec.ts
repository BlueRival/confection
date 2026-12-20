import { describe, expect, it } from 'vitest';
import { contrastMath, type Color, type Segment } from './contrast-math.ts';

const math = contrastMath();
const WHITE: Color = [255, 255, 255, 1];
const BLACK: Color = [0, 0, 0, 1];
const point = (color: Color): Segment => [color, color];

describe('the worst contrast of a text color against every color behind it', () => {
  it('is the same for light text on dark as for dark text on light', () => {
    expect(math.worstRatio(BLACK, [point(WHITE)])).toBe(21);
    expect(math.worstRatio(WHITE, [point(BLACK)])).toBe(21);
  });

  it('measures a text that lets the backdrop show through against the mixed color', () => {
    expect(math.worstRatio([0, 0, 0, 0.5], [point(WHITE)])).toBeCloseTo(3.9766, 3);
  });

  it('measures light text against the lightest color of a gradient, which is one of its stops', () => {
    expect(
      math.worstRatio(WHITE, [
        [
          [255, 0, 0, 1],
          [0, 255, 255, 1],
        ],
      ]),
    ).toBeCloseTo(1.2539, 4);
  });

  it('measures dark text against the darkest color of a gradient, even where it lies between the stops', () => {
    // The ends give 5.25 and the middle 5.28; the darkest color, between them, gives 4.02.
    expect(
      math.worstRatio(BLACK, [
        [
          [255, 0, 0, 1],
          [0, 255, 255, 1],
        ],
      ]),
    ).toBeCloseTo(4.0217, 4);
  });

  it('gives 1 when the text matches a color somewhere in the gradient', () => {
    expect(math.worstRatio([118, 118, 118, 1], [[BLACK, WHITE]])).toBe(1);
  });

  it('takes the worst of all the parts of a gradient', () => {
    expect(
      math.worstRatio(BLACK, [
        [WHITE, WHITE],
        [WHITE, [118, 118, 118, 1]],
      ]),
    ).toBeCloseTo(4.6233, 3);
  });

  it('cannot measure a text that lets a gradient show through', () => {
    expect(math.worstRatio([0, 0, 0, 0.5], [[BLACK, WHITE]])).toBeNull();
  });
});

describe('the colors of a gradient laid over what is behind it', () => {
  it('mixes each stop with the color below', () => {
    expect(
      math.compose(
        [
          [
            [0, 0, 0, 0.5],
            [0, 0, 0, 0],
          ],
        ],
        [point(WHITE)],
      ),
    ).toEqual([[[127.5, 127.5, 127.5, 1], WHITE]]);
  });

  it('mixes a plain color over each part of a gradient', () => {
    expect(math.compose([point([0, 0, 0, 0.5])], [[BLACK, WHITE]])).toEqual([[BLACK, [127.5, 127.5, 127.5, 1]]]);
  });

  it('keeps every color of a pattern as its own choice', () => {
    expect(math.compose([point(BLACK), point([0, 0, 0, 0])], [point(WHITE)])).toEqual([point(BLACK), point(WHITE)]);
  });

  it('cannot lay a gradient over a gradient', () => {
    expect(math.compose([[BLACK, WHITE]], [[WHITE, BLACK]])).toBeNull();
  });

  it('splits the stops into the parts between neighbors, and one color into a part of its own', () => {
    expect(math.segmentsOf([BLACK, WHITE, BLACK])).toEqual([
      [BLACK, WHITE],
      [WHITE, BLACK],
    ]);
    expect(math.segmentsOf([WHITE])).toEqual([point(WHITE)]);
  });
});

describe('the stop colors of a computed background', () => {
  it('reads the stops of a gradient in order, whatever their positions and hints', () => {
    expect(math.stopsOf('linear-gradient(135deg, rgb(1, 2, 3), rgba(0, 0, 0, 0.5) 40%, 60%, rgb(4, 5, 6) 90% 100%)')).toEqual([
      'rgb(1, 2, 3)',
      'rgba(0, 0, 0, 0.5)',
      'rgb(4, 5, 6)',
    ]);
    expect(math.stopsOf('repeating-radial-gradient(circle at center, rgb(1, 2, 3), rgb(4, 5, 6) 10px)')).toEqual(['rgb(1, 2, 3)', 'rgb(4, 5, 6)']);
  });

  it('refuses what has no stops to read: a picture, two layers, another color space', () => {
    expect(math.stopsOf('url("picture.png")')).toBeNull();
    expect(math.stopsOf('linear-gradient(rgb(1, 2, 3), rgb(4, 5, 6)), linear-gradient(rgb(1, 2, 3), rgb(4, 5, 6))')).toBeNull();
    expect(math.stopsOf('linear-gradient(in oklab, rgb(1, 2, 3), rgb(4, 5, 6))')).toBeNull();
    expect(math.stopsOf('linear-gradient(oklch(0.5 0.2 260), rgb(4, 5, 6))')).toBeNull();
  });
});
