import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { placesInLanes, placesOf, ranksOf } from './place.ts';
import type { Way } from './place.ts';

const COUNT = 12;
const waysOf = fc.array(fc.tuple(fc.nat(COUNT - 1), fc.nat(COUNT - 1)), { maxLength: 30 });
const tracks = (ways: readonly Way[], count: number, align: 'center' | 'start' = 'center'): number[][] =>
  placesOf(count, ways, align).map(({ rank, first, last }) => [rank, first, last]);

describe('the places in a diagram', () => {
  it('are one step further for each connector, and as far as the longest way', () => {
    expect(
      ranksOf(4, [
        [0, 1],
        [1, 2],
        [2, 3],
        [0, 3],
      ]),
    ).toEqual([0, 1, 2, 3]);
  });

  it('do not change for a way back', () => {
    expect(
      ranksOf(3, [
        [0, 1],
        [1, 2],
        [2, 0],
        [1, 1],
      ]),
    ).toEqual([0, 1, 2]);
  });

  it('put a thing in the middle of those that follow it', () => {
    const tree: Way[] = [
      [0, 1],
      [0, 2],
      [2, 3],
      [2, 4],
    ];
    expect(tracks(tree, 5)).toEqual([
      [0, 0, 2],
      [1, 0, 0],
      [1, 1, 2],
      [2, 1, 1],
      [2, 2, 2],
    ]);
  });

  it('put a thing between the things that lead to it', () => {
    const merge: Way[] = [
      [0, 2],
      [1, 2],
    ];
    expect(tracks(merge, 3)).toEqual([
      [0, 0, 0],
      [0, 1, 1],
      [1, 0, 1],
    ]);
  });

  it('keep the first way out of each thing straight when they are level with it', () => {
    const flow: Way[] = [
      [0, 1],
      [1, 2],
      [1, 3],
    ];
    expect(tracks(flow, 4, 'start')).toEqual([
      [0, 0, 0],
      [1, 0, 0],
      [2, 0, 0],
      [2, 1, 1],
    ]);
  });

  it('lie beside each other where nothing joins them', () => {
    expect(tracks([], 3)).toEqual([
      [0, 0, 0],
      [0, 1, 1],
      [0, 2, 2],
    ]);
  });

  it('are not the same for two things that share one of those that lead to them', () => {
    const shared: Way[] = [
      [2, 3],
      [0, 4],
      [1, 3],
      [1, 4],
    ];
    expect(tracks(shared, 5).slice(3)).toEqual([
      [1, 1, 2],
      [1, 0, 0],
    ]);
  });

  it('are never the same for two things, whatever joins them', async () => {
    await fc.assert(
      fc.property(waysOf, fc.constantFrom('center', 'start'), (ways, align) => {
        const taken = placesOf(COUNT, ways, align).flatMap(({ rank, first, last }) =>
          Array.from({ length: last - first + 1 }, (_, index) => `${rank} ${first + index}`),
        );
        expect(new Set(taken).size).toBe(taken.length);
      }),
    );
  });

  it('stay in their lane, beside another thing at the same distance', () => {
    const places = placesInLanes(
      [0, 1, 1, 0],
      [
        [0, 1],
        [0, 2],
        [2, 3],
      ],
    );
    expect(places.map(({ rank, first }) => [rank, first])).toEqual([
      [0, 0],
      [1, 0],
      [1, 1],
      [2, 0],
    ]);
  });
});
