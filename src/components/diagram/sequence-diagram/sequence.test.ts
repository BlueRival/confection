import { describe, expect, it } from 'vitest';
import { spacesOf, timelineOf } from './sequence.ts';
import type { Message } from './sequence.ts';

const call = (from: number, to: number, letters = 10): Message => ({ from, to, letters, isReply: false });
const reply = (from: number, to: number): Message => ({ ...call(from, to), isReply: true });
const busy = (messages: readonly Message[]): (readonly [number, number, number])[] => {
  const { rows, bars } = timelineOf(messages);
  const at = (y: number): number => rows.findIndex((row) => row.y === y);
  return bars.map(({ who, top, bottom }) => [who, at(top), at(bottom)] as const);
};

describe('the time in a sequence', () => {
  it('runs down, message after message', () => {
    const { rows, height } = timelineOf([call(0, 1), call(1, 1), reply(1, 0)]);
    expect(rows.map(({ y }) => y)).toEqual([22, 62, 134]);
    expect(rows.map(({ drop }) => drop)).toEqual([0, 32, 0]);
    expect(height).toBeGreaterThan(134);
    expect(timelineOf([]).rows).toEqual([]);
  });

  it('keeps a participant busy from a message to its reply, also while it asks others', () => {
    expect(busy([call(0, 1), call(1, 2), reply(2, 1), reply(1, 0)])).toEqual([
      [2, 1, 2],
      [1, 0, 3],
    ]);
  });

  it('keeps nobody busy with a message that has no reply, nor with a reply to nothing', () => {
    expect(busy([call(0, 1), reply(2, 0)])).toEqual([]);
  });

  it('stops a line at the edge of a busy participant', () => {
    expect(timelineOf([call(0, 1), call(1, 2), reply(1, 0)]).rows.map(({ insets }) => insets)).toEqual([
      [0, 5],
      [5, 0],
      [5, 0],
    ]);
  });
});

describe('the space between the participants', () => {
  it('holds the longest label between two of them', () => {
    expect(spacesOf([call(0, 1, 12), call(1, 0, 20), call(1, 2, 5)], 3)).toEqual([20, 5, 0]);
  });

  it('is not wider for a label over several spaces that fits in one of them', () => {
    expect(spacesOf([call(0, 2, 18), call(0, 1, 20)], 3)).toEqual([20, 0, 0]);
    expect(spacesOf([call(0, 2, 30), call(1, 2, 20)], 3)).toEqual([0, 30, 0]);
  });

  it('follows the last participant where it sends a message to itself', () => {
    expect(spacesOf([call(1, 1, 14)], 2)).toEqual([0, 14]);
  });
});
