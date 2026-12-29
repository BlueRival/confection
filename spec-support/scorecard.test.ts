import { describe, expect, it } from 'vitest';
import { scoreOf } from './scorecard.ts';
import type { Answer } from './scorecard.ts';

/** A mock of the answer of the Scorecard service. */
const answer = (status: number, body: string): (() => Promise<Answer>) => {
  return () => Promise.resolve({ ok: status >= 200 && status < 300, status, text: () => Promise.resolve(body) });
};

describe('the score of the Scorecard service', () => {
  it('is the score of its answer', async () => {
    expect(await scoreOf(answer(200, '{"score":8.4,"checks":[]}'))).toEqual({ score: 8.4, note: null });
  });

  it.each([
    [404, 'the service answered 404'],
    [500, 'the service answered 500'],
    [429, 'the service answered 429'],
  ])('is none when the service answers %s, with a note that says the recorded score is kept', async (status, why) => {
    expect(await scoreOf(answer(status, 'not found'))).toEqual({
      score: null,
      note: `OpenSSF Scorecard: the recorded score is kept, because ${why}.`,
    });
  });

  it('is none when the service cannot be reached', async () => {
    const scored = await scoreOf(() => Promise.reject(new Error('fetch failed')));
    expect(scored).toEqual({
      score: null,
      note: 'OpenSSF Scorecard: the recorded score is kept, because the service did not answer (fetch failed).',
    });
  });

  it.each([
    ['is not JSON', '<html>'],
    ['has no score', '{"checks":[]}'],
    ['has a score that is text', '{"score":"high"}'],
    ['has a score above ten', '{"score":11}'],
    ['has a score below zero', '{"score":-1}'],
    ['is empty', ''],
  ])('is none when the answer %s', async (_what, body) => {
    expect(await scoreOf(answer(200, body))).toEqual({
      score: null,
      note: 'OpenSSF Scorecard: the recorded score is kept, because the answer of the service holds no score.',
    });
  });

  it('takes a score of zero and of ten', async () => {
    expect([(await scoreOf(answer(200, '{"score":0}'))).score, (await scoreOf(answer(200, '{"score":10}'))).score]).toEqual([0, 10]);
  });
});
