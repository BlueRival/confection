// Whether a condition holds for the answers of a form.
import { answerOf, compareAnswers, isFilled, limitText, textOfAnswer, textsIn } from './answers';
import type { Answer, Answers, Condition, Limit, Wanted } from './form-rules.types';

type Values = string | number | readonly (string | number)[];
type Comparison = Exclude<Wanted, Values | boolean>;

const isComparison = (wanted: Values | Comparison): wanted is Comparison => typeof wanted === 'object' && !Array.isArray(wanted);

const isAnyOf = (answer: Answer, values: Values): boolean => {
  const wanted = new Set((typeof values === 'object' ? values : [values]).map(String));
  return textsIn(answer).some((text) => wanted.has(text));
};

// An empty answer is under no limit and over none.
function isWithin(answer: Answer, limit: Limit | undefined, side: 1 | -1, answers: Answers): boolean {
  if (limit === undefined) {
    return true;
  }
  const [text, bound] = [textOfAnswer(answer), limitText(limit, answers)];
  return text !== '' && bound !== '' && compareAnswers(text, bound) * side >= 0;
}

function isAsWanted(answer: Answer, wanted: Wanted, answers: Answers): boolean {
  if (typeof wanted === 'boolean') {
    return isFilled(answer) === wanted;
  }
  if (!isComparison(wanted)) {
    return isAnyOf(answer, wanted);
  }
  const isRefused = wanted.not !== undefined && isAnyOf(answer, wanted.not);
  return !isRefused && isWithin(answer, wanted.min, 1, answers) && isWithin(answer, wanted.max, -1, answers);
}

/** Whether a condition holds. `true` and `false` stand for themselves. */
export function holds(condition: Condition | boolean, answers: Answers): boolean {
  if (typeof condition === 'boolean') {
    return condition;
  }
  if (typeof condition === 'function') {
    return condition(answers);
  }
  const choices: readonly Readonly<Record<string, Wanted>>[] = Array.isArray(condition) ? condition : [condition];
  return choices.some((choice) => Object.entries(choice).every(([name, wanted]) => isAsWanted(answerOf(answers, name), wanted, answers)));
}
