// What is wrong with one answer, in words that say how to fix it.
import { formatLong, isValidISO } from '../dates';
import type { TextKey } from '../language/english';
import { timeText } from '../language/formats';
import { textOf } from '../language/language';
import { numberFormat } from '../language/numbers';
import type { Audience } from '../language/reader';
import { answerOf, compareAnswers, isFilled, isNumber, limitText, textOfAnswer } from './answers';
import { holds } from './conditions';
import type { Answers, FieldRules, Limit, RuleName } from './form-rules.types';

/** How a field is answered, which decides the words of the message for an empty one. */
export type AnswerKind = 'text' | 'choice' | 'box';

/** The field that is checked, and the reader of the message. */
export interface CheckedField {
  readonly name: string;
  readonly kind: AnswerKind;
  readonly isRequired: boolean;
  readonly labelOf: (name: string) => string;
  readonly reader: Audience;
}

/** A rule that an answer breaks, and the standard message for it. */
interface Broken {
  readonly rule: RuleName;
  readonly text: string;
}

const EMPTY: Readonly<Record<AnswerKind, TextKey>> = { text: 'answerNeeded', choice: 'choiceNeeded', box: 'boxNeeded' };
const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u;

// The parts of a rule about a limit: what it allows, and its message for a number and for a date or a time.
interface LimitRule {
  readonly rule: 'min' | 'max' | 'after' | 'before';
  readonly allows: (order: number) => boolean;
  readonly number: TextKey;
  readonly moment: TextKey;
}
const LIMITS: readonly LimitRule[] = [
  { rule: 'min', allows: (order) => order >= 0, number: 'numberFrom', moment: 'momentFrom' },
  { rule: 'max', allows: (order) => order <= 0, number: 'numberUpTo', moment: 'momentUpTo' },
  { rule: 'after', allows: (order) => order > 0, number: 'numberOver', moment: 'momentAfter' },
  { rule: 'before', allows: (order) => order < 0, number: 'numberUnder', moment: 'momentBefore' },
];

/** A limit as the reader writes it: 1,250, October 30, 2026 or 2:30 p.m. */
function limitWords(text: string, reader: Audience): string {
  if (isNumber(text)) {
    return numberFormat(reader).format(Number(text));
  }
  // A date, a time, or a date and a time with a T between them.
  const [date, time] = text.includes('T') ? text.split('T') : [text, text];
  const [day, hour] = [isValidISO(date) ? formatLong(date, reader) : '', timeText(reader, time)];
  return day && hour ? textOf(reader, 'dateAtTime', { date: day, time: hour }) : day || hour || text;
}

function isUrl(text: string): boolean {
  return /^https?:\/\//i.test(text) && URL.canParse(text);
}

const matches = (text: string, pattern: string): boolean => new RegExp(`^(?:${pattern})$`, 'u').test(text);

function brokenLimit(text: string, rules: FieldRules, answers: Answers, field: CheckedField): Broken | undefined {
  for (const { rule, allows, number, moment } of LIMITS) {
    const limit: Limit | undefined = rules[rule];
    const bound = limit === undefined ? '' : limitText(limit, answers);
    if (bound !== '' && !allows(compareAnswers(text, bound))) {
      const values = { label: field.labelOf(field.name), limit: limitWords(bound, field.reader) };
      return { rule, text: textOf(field.reader, isNumber(bound) ? number : moment, values) };
    }
  }
  return undefined;
}

function brokenText(text: string, rules: FieldRules, answers: Answers, field: CheckedField): Broken | undefined {
  const label = field.labelOf(field.name);
  const say = (rule: RuleName, key: TextKey, values = {}): Broken => ({ rule, text: textOf(field.reader, key, { label, ...values }) });
  if (rules.minLength !== undefined && text.length < rules.minLength) {
    return say('minLength', 'textAtLeast', { count: rules.minLength });
  }
  if (rules.maxLength !== undefined && text.length > rules.maxLength) {
    return say('maxLength', 'textAtMost', { count: rules.maxLength });
  }
  if (rules.format === 'email' && !EMAIL.test(text)) {
    return say('format', 'emailNeeded');
  }
  if (rules.format === 'url' && !isUrl(text)) {
    return say('format', 'webAddressNeeded');
  }
  if (rules.pattern !== undefined && !matches(text, rules.pattern)) {
    return say('pattern', 'otherFormNeeded');
  }
  if (rules.same !== undefined && text !== textOfAnswer(answerOf(answers, rules.same))) {
    return say('same', 'sameNeeded', { other: field.labelOf(rules.same) });
  }
  return undefined;
}

/** The message of a broken rule: the one of the page, or the standard one. */
export const messageFor = (rules: FieldRules, { rule, text }: Broken): string =>
  (typeof rules.message === 'string' ? rules.message : rules.message?.[rule]) ?? text;

/** Whether the field must have an answer now. */
export const isRequired = (rules: FieldRules, answers: Answers): boolean => holds(rules.required ?? false, answers);

/** What is wrong with the answer of a field, or '' when it meets every rule that needs no question to the page. */
export function checkAnswer(rules: FieldRules, answers: Answers, field: CheckedField): string {
  const answer = answerOf(answers, field.name);
  if (!isFilled(answer)) {
    const text = textOf(field.reader, EMPTY[field.kind], { label: field.labelOf(field.name) });
    return field.isRequired ? messageFor(rules, { rule: 'required', text }) : '';
  }
  const text = textOfAnswer(answer);
  const broken = brokenText(text, rules, answers, field) ?? brokenLimit(text, rules, answers, field);
  return broken ? messageFor(rules, broken) : '';
}
