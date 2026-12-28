// What a form knows about its fields: their answers, which of them count, and what is wrong with each.
import { answerOf, isFilled, readAnswers } from '../../../shared/form-rules/answers';
import { checkAnswer } from '../../../shared/form-rules/check-answer';
import { holds } from '../../../shared/form-rules/conditions';
import type { Answers, FieldRules, FormRules } from '../../../shared/form-rules/form-rules.types';
import { comparedWith } from '../../../shared/form-rules/read-rules';
import { readerOf, textOf } from '../../../shared/language/language';
import { fieldsIn, groupsAround, groupsNamed, isMarkedRequired, kindOf, labelOf, OwnAttributes, partsOf } from './form.fields';
import type { FormField } from './form.fields';

const NO_RULES: FieldRules = {};

export class FormChecks {
  rules: FormRules = {};
  private readonly attributes = new OwnAttributes();
  // The names that a condition hides or blocks now.
  private blocked: ReadonlySet<string> = new Set();
  // The last answer of the page's own check for each field, so one answer is asked about once.
  private readonly asked = new Map<string, { about: string; result: Promise<string> }>();

  // The host is a function because it does not exist yet when a server draws the element.
  constructor(private readonly host: () => HTMLElement) {}

  /** The form around the element, or the one between its tags. */
  get form(): HTMLFormElement | null {
    return this.host().closest('form') ?? this.host().querySelector('form');
  }

  get fields(): FormField[] {
    return fieldsIn(this.host());
  }

  get answers(): Answers {
    return readAnswers(this.form ? new FormData(this.form) : []);
  }

  rulesOf(name: string): FieldRules {
    return this.rules[name] ?? NO_RULES;
  }

  /** Shows, hides and blocks the fields by their conditions. A field that is blocked sends nothing, which can change the conditions of others. */
  applyConditions(): void {
    // The browser would stop the submit with a message of its own before anything here can check.
    this.form?.setAttribute('novalidate', '');
    const most = Object.keys(this.rules).length + 1;
    for (let round = 0; round < most; round += 1) {
      if (!this.applyOnce(this.answers)) {
        return;
      }
    }
    console.error('cf-form: the conditions of these fields go in a circle, so none of them settles.', this.host());
  }

  private applyOnce(answers: Answers): boolean {
    const [fields, blocked] = [this.fields, new Set<string>()];
    for (const [name, { show, disabled }] of Object.entries(this.rules)) {
      const isShown = show === undefined || holds(show, answers);
      const groups = groupsNamed(this.host(), name);
      for (const part of groups.length > 0 ? groups : fields.filter((field) => field.name === name).flatMap(partsOf)) {
        this.attributes.put(part, 'hidden', !isShown);
      }
      if (!isShown || (disabled !== undefined && holds(disabled, answers))) {
        blocked.add(name);
      }
    }
    this.blocked = blocked;
    return fields.map((field) => this.applyTo(field, answers)).some(Boolean);
  }

  private applyTo(field: FormField, answers: Answers): boolean {
    const isBlocked = this.isBlocked(field);
    const { required } = this.rulesOf(field.name);
    const isRequired = required !== undefined && !isBlocked && holds(required, answers);
    let isChanged = false;
    for (const element of field.elements) {
      this.attributes.put(element, 'required', isRequired);
      isChanged = this.attributes.put(element, 'disabled', isBlocked) || isChanged;
    }
    return isChanged;
  }

  /** Whether a condition hides or blocks a field, itself or with a group it is in. */
  isBlocked({ name, elements }: FormField): boolean {
    return this.blocked.has(name) || elements.some((element) => groupsAround(this.host(), element).some((group) => this.blocked.has(group)));
  }

  /** The filled fields whose rules compare them with this one. */
  comparedTo(name: string): FormField[] {
    const { answers } = this;
    return this.fields.filter((field) => comparedWith(this.rulesOf(field.name)).includes(name) && isFilled(answerOf(answers, field.name)));
  }

  /** What is wrong with a field, or nothing. The check of the page is asked only when `isDone` says that the person is done with the field. */
  async problemsOf(field: FormField, isDone: boolean): Promise<readonly string[]> {
    if (this.isBlocked(field)) {
      return [];
    }
    const [element] = field.elements;
    if (element?.showProblems) {
      return isDone ? element.showProblems() : [];
    }
    const own = (await element?.getProblem?.()) ?? (element ? nativeProblem(element) : '');
    const problem = own || this.brokenRule(field) || (isDone ? await this.ask(field) : '');
    return problem ? [problem] : [];
  }

  private brokenRule(field: FormField): string {
    const { fields } = this;
    return checkAnswer(this.rulesOf(field.name), this.answers, {
      name: field.name,
      kind: kindOf(field),
      isRequired: isMarkedRequired(field),
      labelOf: (name) => {
        const named = fields.find((one) => one.name === name);
        return named ? labelOf(named) : name;
      },
      reader: readerOf(this.host()),
    });
  }

  // The check of the page. An error in it, or a server that does not answer, is a problem too: the answer is not known to be right.
  private async ask(field: FormField): Promise<string> {
    const { check } = this.rulesOf(field.name);
    const { answers } = this;
    const answer = answerOf(answers, field.name);
    if (!check || !isFilled(answer)) {
      return '';
    }
    const about = JSON.stringify(answers);
    const last = this.asked.get(field.name);
    const result = last?.about === about ? last.result : Promise.resolve().then(() => check(answer, answers));
    this.asked.set(field.name, { about, result });
    try {
      return await result;
    } catch (error) {
      console.error(`cf-form: the check of "${field.name}" failed.`, error);
      this.asked.delete(field.name);
      return textOf(this.host(), 'couldNotCheck', { label: labelOf(field) });
    }
  }
}

// What the browser finds wrong with a native field, other than that it is empty.
function nativeProblem(element: HTMLElement): string {
  if (!(element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement)) {
    return '';
  }
  const { valid, valueMissing } = element.validity;
  return valid || valueMissing ? '' : element.validationMessage;
}
