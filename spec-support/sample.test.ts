// The rule that the samples of one element can stand together on one page.
import { describe, expect, it } from 'vitest';
import { samplesSchema } from './sample.ts';

const samplesOf = (...htmls: string[]): object[] => htmls.map((html, index) => ({ name: `Sample ${index + 1}`, html }));
const problemsOf = (...htmls: string[]): string[] => samplesSchema.safeParse(samplesOf(...htmls)).error?.issues.map((issue) => issue.message) ?? [];

describe('the samples of an element', () => {
  it('have ids of their own, because a page shows them together', () => {
    expect(problemsOf('<p id="a">1</p>', '<p id="b">2</p>', '<p data-id="a" aria-labelledby="a">3</p>')).toEqual([]);
    expect(problemsOf('<p id="a">1</p><p id="b"></p>', '<p>2</p>', '<p class="x" id="a">3</p>')).toEqual([
      'more than one element of the samples has the id "a"',
    ]);
    expect(problemsOf('<p id="a">1</p><i id="a"></i>', '<p>2</p>', '<p>3</p>')).toEqual(['more than one element of the samples has the id "a"']);
  });

  it('have the parts that their actions name', () => {
    const [first, ...others] = samplesOf('<p id="a">1</p>', '<p>2</p>', '<p>3</p>');
    const messages = (to: string) =>
      samplesSchema
        .safeParse([{ ...first, actions: [{ from: 'a', on: 'click', does: 'show', to }] }, ...others])
        .error?.issues.map(({ message }) => message);
    expect(messages('a')).toBeUndefined();
    expect(messages('gone')).toEqual(['an action names the id "gone", which no element of the samples has']);
  });
});
