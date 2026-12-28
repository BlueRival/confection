// The rules and the conditions of a form without a page: what each says for an answer.
import { describe, expect, it } from 'vitest';
import { readerFor } from '../language/reader.ts';
import { answerOf, isFilled, readAnswers } from './answers.ts';
import { checkAnswer } from './check-answer.ts';
import { holds } from './conditions.ts';
import type { Answer, Answers, Condition, FieldRules, FormRules } from './form-rules.types.ts';
import { comparedWith, readRules } from './read-rules.ts';

const check = (answer: Answer, rules: FieldRules, others: Answers = {}, formats = ''): string =>
  checkAnswer(
    rules,
    { ...others, it: answer },
    { name: 'it', kind: 'text', isRequired: rules.required === true, labelOf: (name) => `[${name}]`, reader: readerFor('en', formats) },
  );

const empty = (kind: 'choice' | 'box'): string => checkAnswer({}, {}, { name: 'it', kind, isRequired: true, labelOf: (name) => name, reader: 'en' });

describe('a rule', () => {
  it.each<[Answer, FieldRules, string]>([
    ['', { required: true }, '[it]: enter an answer'],
    ['  ', { required: true }, '[it]: enter an answer'],
    ['a', { required: true }, ''],
    ['', { minLength: 3, format: 'email', min: 4, same: 'other' }, ''],
    ['ab', { minLength: 3 }, '[it]: enter 3 characters or more'],
    ['abc', { minLength: 3, maxLength: 3 }, ''],
    ['abcd', { maxLength: 3 }, '[it]: enter 3 characters or fewer'],
    ['9', { min: 10 }, '[it]: enter 10 or more'],
    ['10', { min: 10, max: 10 }, ''],
    ['1251', { max: 1250 }, '[it]: enter 1,250 or less'],
    ['5', { after: 5 }, '[it]: enter more than 5'],
    ['5', { before: 5 }, '[it]: enter less than 5'],
    ['2026-10-29', { min: '2026-10-30' }, '[it]: enter October 30, 2026 or later'],
    ['2026-10-31', { max: '2026-10-30' }, '[it]: enter October 30, 2026 or earlier'],
    ['2026-10-30', { after: '2026-10-30' }, '[it]: enter later than October 30, 2026'],
    ['2026-10-30', { before: '2026-10-30' }, '[it]: enter earlier than October 30, 2026'],
    ['2026-10-31', { after: '2026-10-30' }, ''],
    ['name@example.com', { format: 'email' }, ''],
    ['name@example', { format: 'email' }, '[it]: enter an email address, such as name@example.com'],
    ['a b@example.com', { format: 'email' }, '[it]: enter an email address, such as name@example.com'],
    ['https://example.com/a?b=1', { format: 'url' }, ''],
    ['example.com', { format: 'url' }, '[it]: enter a web address, such as https://example.com'],
    ['AB1234', { pattern: '[A-Z]{2}[0-9]{4}' }, ''],
    ['AB12345', { pattern: '[A-Z]{2}[0-9]{4}' }, '[it]: enter it in the form that is asked for'],
  ])('for "%s" with %o says "%s"', (answer, rules, message) => {
    expect(check(answer, rules)).toBe(message);
  });

  it('compares an answer with another field, and has nothing to say while that one is empty', () => {
    const rules: FieldRules = { after: { field: 'start' }, max: { field: 'latest' } };
    expect(check('2026-10-05', rules, { start: '2026-10-05', latest: '' })).toBe('[it]: enter later than October 5, 2026');
    expect(check('2026-10-05', rules, { start: '', latest: '2026-10-01' })).toBe('[it]: enter October 1, 2026 or earlier');
    expect(check('2026-10-05', rules)).toBe('');
    expect([check('one', { same: 'other' }, { other: 'two' }), check('one', { same: 'other' }, { other: 'one' })]).toEqual([
      '[it]: enter the same as in [other]',
      '',
    ]);
    expect(comparedWith({ ...rules, min: 4, same: 'other' })).toEqual(['latest', 'start', 'other']);
  });

  it('writes a limit in the formats of the page', () => {
    expect(check('2026-10-01', { min: '2026-10-30' }, {}, 'uk')).toContain('30 October 2026');
    expect(check('08:00', { min: '14:30' }, {}, 'uk')).toBe('[it]: enter 14:30 or later');
    expect(check('2026-10-30T08:00', { min: '2026-10-30T14:30' }, {}, 'uk')).toMatch(/30 October 2026.*14:30/);
  });

  it('gives the message of the page: one for all rules, or one for a rule', () => {
    expect(check('a', { minLength: 2, message: 'Two letters' })).toBe('Two letters');
    expect(check('a', { minLength: 2, message: { minLength: 'Two letters' } })).toBe('Two letters');
    expect(check('', { required: true, message: { minLength: 'Two letters' } })).toBe('[it]: enter an answer');
  });

  it('asks for a choice or a box in other words than for a text', () => {
    expect([empty('choice'), empty('box')]).toEqual(['it: choose an option', 'it: select the box']);
  });
});

describe('a condition', () => {
  const answers: Answers = { contact: 'phone', topics: ['a', 'b'], seats: '12', empty: '', from: '2026-10-05' };
  it.each<[Condition | boolean, boolean]>([
    [true, true],
    [false, false],
    [{ contact: 'phone' }, true],
    [{ contact: 'email' }, false],
    [{ contact: ['email', 'phone'] }, true],
    [{ topics: 'b' }, true],
    [{ topics: ['c', 'd'] }, false],
    [{ contact: true, empty: false, missing: false }, true],
    [{ empty: true }, false],
    [{ contact: { not: 'phone' } }, false],
    [{ contact: { not: ['email', 'text'] } }, true],
    [{ seats: { min: 10 } }, true],
    [{ seats: { min: 10, max: 11 } }, false],
    [{ seats: 12 }, true],
    [{ from: { min: '2026-10-05', max: '2026-10-05' } }, true],
    [{ empty: { min: 0 } }, false],
    [{ contact: 'phone', seats: { max: 5 } }, false],
    [[{ contact: 'email' }, { seats: { min: 10 } }], true],
    [[], false],
    [(all) => all['contact'] === 'phone', true],
  ])('%o is %s', (condition, expected) => {
    expect(holds(condition, answers)).toBe(expected);
  });
});

describe('the answers of a form', () => {
  it('hold a list for a name that is sent more than once, and a file as it is', () => {
    const file = new File(['x'], 'plan.pdf');
    expect(
      readAnswers([
        ['a', '1'],
        ['b', '2'],
        ['a', '3'],
        ['c', file],
      ]),
    ).toEqual({ a: ['1', '3'], b: '2', c: file });
    expect([isFilled(file), isFilled(new File([], '')), isFilled([]), isFilled(['1', ''])]).toEqual([true, false, false, false]);
  });

  it('join the two values of a field that sends them under names of their own', () => {
    expect(answerOf({ 'stay-start': '1', 'stay-end': '2', stayed: '3' }, 'stay')).toEqual(['1', '2']);
    expect(answerOf({}, 'constructor')).toEqual([]);
  });
});

describe('the rules of a page', () => {
  it('can be JSON text', () => {
    expect(readRules('{ "a": { "required": true } }')).toEqual({ rules: { a: { required: true } }, mistakes: [] });
    expect([readRules(''), readRules(undefined)]).toEqual([
      { rules: {}, mistakes: [] },
      { rules: {}, mistakes: [] },
    ]);
  });

  it('tell their mistakes: a text that is no JSON, a rule that does not exist, and a pattern that cannot be read', () => {
    expect(readRules('{ a: 1 }').mistakes).toEqual(['the rules are not valid JSON.']);
    const wrong = { a: { requird: true }, b: { pattern: '[a-' } } as FormRules;
    expect(readRules(wrong).mistakes).toEqual([
      '"a" has the rule "requird", which does not exist.',
      '"b" has a pattern that is no regular expression.',
    ]);
  });
});
