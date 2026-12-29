import { describe, expect, it } from 'vitest';
import { answerOf } from './sound.ts';

const FILE = Buffer.from('0123456789');
const partOf = (range: string | undefined): readonly [number, string | undefined, string] => {
  const answer = answerOf(FILE, range);
  return [answer.status, answer.headers['content-range'], String(answer.body)];
};

describe('the answer to a request for the sound of the tests', () => {
  it('is the whole file for a request that names no part', () => {
    expect(partOf(undefined)).toEqual([200, undefined, '0123456789']);
  });

  it('says that the file can be asked for in parts', () => {
    expect([answerOf(FILE, undefined).headers['accept-ranges'], answerOf(FILE, 'bytes=2-3').headers['accept-ranges']]).toEqual(['bytes', 'bytes']);
  });

  it.each([
    ['bytes=0-', '0123456789', 'bytes 0-9/10'],
    ['bytes=4-', '456789', 'bytes 4-9/10'],
    ['bytes=2-5', '2345', 'bytes 2-5/10'],
    ['bytes=9-9', '9', 'bytes 9-9/10'],
    ['bytes=6-99', '6789', 'bytes 6-9/10'],
  ])('is the part of the file for %s', (range, body, says) => {
    expect(partOf(range)).toEqual([206, says, body]);
  });

  it('is of the kind of a sound', () => {
    expect([answerOf(FILE, undefined).contentType, answerOf(FILE, 'bytes=0-1').contentType]).toEqual(['audio/wav', 'audio/wav']);
  });

  it.each(['', 'bytes=-4', 'lines=1-2', 'bytes=a-b'])('is the whole file for the request %j, which names no part from a start', (range) => {
    expect(partOf(range)).toEqual([200, undefined, '0123456789']);
  });
});
