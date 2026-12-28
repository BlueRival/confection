// The answers of a form: what each field sends, and how two of them compare.
import type { Answer, AnswerPart, Answers, Limit } from './form-rules.types';

/** The answers of a form by name. A name that is sent more than once has a list. */
export function readAnswers(entries: Iterable<readonly [string, AnswerPart]>): Answers {
  const found = new Map<string, AnswerPart[]>();
  for (const [name, part] of entries) {
    found.set(name, [...(found.get(name) ?? []), part]);
  }
  return Object.fromEntries([...found].map(([name, parts]) => [name, parts.length === 1 ? (parts[0] ?? '') : parts]));
}

/** The answer of a field. A field that sends two values under names of their own, as `stay-start` and `stay-end`, has both. */
export function answerOf(answers: Answers, name: string): Answer {
  const own = Object.hasOwn(answers, name) ? answers[name] : undefined;
  return own ?? Object.entries(answers).flatMap(([key, answer]) => (key.startsWith(`${name}-`) ? answer : []));
}

/** The parts of an answer as texts. A file is its name. */
export const textsIn = (answer: Answer): string[] =>
  (typeof answer === 'string' || answer instanceof File ? [answer] : [...answer]).map((part) => (typeof part === 'string' ? part : part.name));

/** Whether a field has an answer. One that sends two values has an answer when both are there. */
export function isFilled(answer: Answer): boolean {
  const texts = textsIn(answer);
  return texts.length > 0 && texts.every((text) => text.trim() !== '');
}

export const textOfAnswer = (answer: Answer): string => (textsIn(answer)[0] ?? '').trim();

/** The text of a limit. The answer of another field is '' while it is empty, and then there is no limit. */
export const limitText = (limit: Limit, answers: Answers): string =>
  typeof limit === 'object' ? textOfAnswer(answerOf(answers, limit.field)) : String(limit);

const NUMBER = /^-?\d+(?:\.\d+)?$/;
export const isNumber = (text: string): boolean => NUMBER.test(text);

/** Under 0 when the first answer is the smaller or earlier one, over 0 when it is the larger or later one, and 0 when both are equal. */
export function compareAnswers(one: string, other: string): number {
  if (isNumber(one) && isNumber(other)) {
    return Number(one) - Number(other);
  }
  // A date and a time are sent with the largest part first, so their order is the order of their texts.
  return one === other ? 0 : one < other ? -1 : 1;
}
