// A form that checks its answers and shows or hides its fields by what was entered. The rules are plain data (src/shared/form-rules).
import { Component, Element, Event, Method, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { FIELD_DRAWN } from '../../../shared/drawn';
import { ErrorSummary, focusSummary, goToField } from '../../../shared/error-summary/error-summary';
import type { SummaryError } from '../../../shared/error-summary/error-summary';
import type { Answers, FormRules } from '../../../shared/form-rules/form-rules.types';
import { readRules } from '../../../shared/form-rules/read-rules';
import { textOf } from '../../../shared/language/language';
import { FormChecks } from './form.checks';
import { FieldMessages } from './form.fields';
import type { FormField } from './form.fields';

// A check that takes longer than this, in milliseconds, is told to the person.
const SLOW = 400;

interface ListedError extends SummaryError {
  readonly name: string;
}

// A field gives the form its answer when it is drawn, which is in the next frame. A page in the background has no frames, so the wait is limited.
const FRAME_LIMIT = 100;
const fieldsDrawn = (): Promise<void> =>
  new Promise((done) => {
    requestAnimationFrame(() => done());
    setTimeout(done, FRAME_LIMIT);
  });

/**
 * A form that checks its answers, shows or hides fields by what was entered, and says what to fix. Put it around a `form` or inside one, around the
 * fields. It works with the fields of this library and with native ones, by their `name`. The page gets the `submit` event of its form only when every answer is fine.
 *
 * `rules` holds the rules by field name. `required`, `minLength`, `maxLength`, `min`, `max`, `after`, `before`, `format`, `pattern` and `same` check an
 * answer, `check` is a function of the page that may ask a server, and `message` takes the place of a standard message. `show`, `required` and
 * `disabled` take a condition on other answers, such as `{ "contact": "phone" }`. An element with `data-field="name"` is a group that `show` and
 * `disabled` work for.
 *
 * A field is checked when the person leaves it after a change, and on every key while it shows an error. Sending the form checks all of them, lists the
 * problems at the top, and moves the focus there. A field that is hidden or blocked is not checked and not sent.
 *
 * Events from inside the form end at it. What is around the form hears only what the form itself says.
 *
 * @stopsEvents
 * @slot - The `form` with its fields, or the fields alone inside a `form` of the page, and the button that sends the form. A button with `formnovalidate` sends it without a check.
 * @part error-summary - The list of the problems.
 * @part status - The line that says that the answers are being checked.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-form',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/error-summary/error-summary.css', 'form.css', 'form.host.css'],
  shadow: true,
})
export class CfForm {
  @Element() host!: HTMLElement;

  /** The rules by field name, as an object or as its JSON text. */
  @Prop() rules: FormRules | string = '';
  /** Problems that the page found, such as those of its server, as messages by field name. A message goes away when the person changes the answer. */
  @Prop() errors: Readonly<Record<string, string>> = {};
  /** The heading of the list of problems. Without it, the text `problem` of the language of the page: "There is a problem" in English. */
  @Prop() summaryHeading?: string;

  @State() listed: readonly ListedError[] = [];
  @State() isSlow = false;

  /** When the form was sent and has problems. Detail: `{ errors }`, the messages by field name. */
  @Event({ eventName: 'cf-invalid', bubbles: true, composed: true, cancelable: false }) cfInvalid!: EventEmitter<{
    errors: Readonly<Record<string, string>>;
  }>;

  /** When the form is sent and every answer is fine. `detail.answers` holds the answers by name. `preventDefault()` keeps the browser from sending them, for a page that sends them itself. */
  @Event({ eventName: 'cf-submit', bubbles: true, composed: true, cancelable: true }) cfSubmit!: EventEmitter<{ answers: Answers }>;

  /** The form ends the events of what is inside it (event-delivery.ts). */
  get stopsEvents(): boolean {
    return true;
  }

  private readonly checks = new FormChecks(() => this.host);
  private readonly messages = new FieldMessages();
  // The names of the fields that show a problem.
  private readonly wrong = new Set<string>();
  // Counts the changes of each field, so a check that ends after a newer change is dropped, and all changes together.
  private readonly turns = new Map<string, number>();
  private changes = 0;
  private sending = false;
  private passed = false;
  private focusWanted = false;
  private page: Node | null = null;

  connectedCallback(): void {
    // The submit is caught on the way down, before any listener of the page on the form itself.
    this.page = this.host.getRootNode();
    this.page.addEventListener('submit', this.handleSubmit, true);
    this.page.addEventListener('reset', this.handleReset);
    this.host.addEventListener('input', this.handleInput);
    this.host.addEventListener('change', this.handleChange);
    this.host.addEventListener(FIELD_DRAWN, this.follow);
  }

  disconnectedCallback(): void {
    this.page?.removeEventListener('submit', this.handleSubmit, true);
    this.page?.removeEventListener('reset', this.handleReset);
    this.host.removeEventListener('input', this.handleInput);
    this.host.removeEventListener('change', this.handleChange);
    this.host.removeEventListener(FIELD_DRAWN, this.follow);
  }

  // A page that puts the form in the document first and gives it the rules next does so before this, when no change is reported yet.
  componentWillLoad(): void {
    this.takeRules();
  }

  componentDidLoad(): void {
    if (!this.checks.form && this.checks.fields.length > 0) {
      console.error('cf-form needs a form around it, or between its tags.', this.host);
    }
    this.follow();
    this.errorsChanged();
  }

  componentDidRender(): void {
    if (this.focusWanted && this.listed.length > 0) {
      this.focusWanted = false;
      focusSummary(this.host);
    }
  }

  @Watch('rules')
  rulesChanged(): void {
    this.takeRules();
    this.follow();
  }

  @Watch('errors')
  errorsChanged(): void {
    const errors = this.errors ?? {};
    const found = this.checks.fields.flatMap((field) => (errors[field.name] ? [[field, [errors[field.name] ?? '']] as const] : []));
    if (found.length > 0) {
      this.list(found);
    }
  }

  private takeRules(): void {
    const { rules, mistakes } = readRules(this.rules);
    this.checks.rules = rules;
    for (const mistake of mistakes) {
      console.error(`cf-form: ${mistake}`, this.host);
    }
  }

  /** Checks every field, shows the problems, and moves the focus to them. Resolves to true when every answer is fine. */
  @Method()
  async validate(): Promise<boolean> {
    const found = await this.findAll();
    this.list(found);
    return found.every(([, problems]) => problems.length === 0);
  }

  /** The answers that the form would send now, by name. A name that is sent more than once has a list. */
  @Method()
  async getAnswers(): Promise<Answers> {
    return this.checks.answers;
  }

  // Shows and hides fields by the answers. A field that is no longer there has no problem.
  private readonly follow = (): void => {
    this.checks.applyConditions();
    for (const field of this.checks.fields) {
      if (this.wrong.has(field.name) && this.checks.isBlocked(field)) {
        this.show(field, []);
      }
    }
  };

  private readonly handleInput = (event: Event): void => {
    this.changes += 1;
    // The person is already typing: the list of problems, which is drawn in the next frame, must not pull the focus out of the field.
    this.focusWanted = false;
    this.follow();
    void this.recheck(event, false);
  };

  private readonly handleChange = (event: Event): void => {
    this.changes += 1;
    this.follow();
    void this.recheck(event, true);
  };

  private readonly handleReset = (event: Event): void => {
    if (event.target !== this.checks.form) {
      return;
    }
    // The fields take back their first answers after this event.
    setTimeout(() => {
      for (const field of this.checks.fields) {
        this.show(field, []);
      }
      this.listed = [];
      this.follow();
    });
  };

  // Checks the fields that a change concerns: on a key those that show a problem, and when a field is left that field and those compared with it.
  private async recheck(event: Event, isDone: boolean): Promise<void> {
    const { target } = event;
    const { fields } = this.checks;
    const changed = fields.find(({ elements }) => target instanceof Node && elements.some((element) => element.contains(target)));
    const compared = changed ? this.checks.comparedTo(changed.name) : [];
    const concerned = fields.filter(
      (field) => this.wrong.has(field.name) || (isDone && (field === changed || compared.some(({ name }) => name === field.name))),
    );
    await Promise.all(concerned.map((field) => this.checkOne(field, isDone && field === changed)));
  }

  private async checkOne(field: FormField, isDone: boolean): Promise<void> {
    const turn = (this.turns.get(field.name) ?? 0) + 1;
    this.turns.set(field.name, turn);
    const problems = await this.checks.problemsOf(field, isDone);
    if (this.turns.get(field.name) === turn) {
      this.show(field, problems);
    }
  }

  // A field that checks itself shows its own messages.
  private show(field: FormField, problems: readonly string[]): void {
    if (problems.length > 0) {
      this.wrong.add(field.name);
    } else {
      this.wrong.delete(field.name);
    }
    if (!field.elements.some((element) => 'showProblems' in element)) {
      this.messages.show(field, problems[0] ?? '');
    }
    // The list stays as it is until everything is fixed, so nothing moves under the hands of the person.
    if (this.wrong.size === 0) {
      this.listed = [];
    }
  }

  // The problems of every field. When an answer changes while a server is asked, all are checked again.
  private async findAll(): Promise<(readonly [FormField, readonly string[]])[]> {
    let found: (readonly [FormField, readonly string[]])[] = [];
    let at = '';
    await fieldsDrawn();
    while (at !== this.state) {
      at = this.state;
      this.follow();
      found = await Promise.all(this.checks.fields.map(async (field) => [field, await this.checks.problemsOf(field, true)] as const));
    }
    return found;
  }

  // Changes with every answer. A file has no text, so the count of the changes stands for it.
  private get state(): string {
    return `${this.changes} ${JSON.stringify(this.checks.answers)}`;
  }

  private list(found: readonly (readonly [FormField, readonly string[]])[]): void {
    for (const [field, problems] of found) {
      this.turns.set(field.name, (this.turns.get(field.name) ?? 0) + 1);
      this.show(field, problems);
    }
    this.listed = found.flatMap(([{ name, elements }, problems]) =>
      problems.map((message) => ({ name, message, href: `#${elements[0]?.id ?? ''}` })),
    );
    this.focusWanted = this.listed.length > 0;
  }

  private readonly handleSubmit = (event: Event): void => {
    const { form } = this.checks;
    if (!form || event.target !== form || this.passed) {
      return;
    }
    const submitter = event instanceof SubmitEvent ? event.submitter : null;
    if (submitter instanceof HTMLElement && submitter.hasAttribute('formnovalidate')) {
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!this.sending) {
      void this.send(form, submitter);
    }
  };

  // Checks everything and then sends the form again, this time to the page.
  private async send(form: HTMLFormElement, submitter: HTMLElement | null): Promise<void> {
    this.sending = true;
    const slow = setTimeout(() => {
      this.isSlow = true;
    }, SLOW);
    const isFine = await this.validate();
    clearTimeout(slow);
    this.isSlow = false;
    this.sending = false;
    if (!isFine) {
      this.cfInvalid.emit({ errors: Object.fromEntries(this.listed.toReversed().map(({ name, message }) => [name, message])) });
      return;
    }
    if (this.cfSubmit.emit({ answers: this.checks.answers }).defaultPrevented) {
      return;
    }
    this.passed = true;
    form.requestSubmit(submitter?.isConnected ? submitter : null);
    this.passed = false;
  }

  private readonly pick = ({ href, message }: SummaryError): void => {
    const name = this.listed.find((one) => one.href === href && one.message === message)?.name;
    const element = this.checks.fields.find((field) => field.name === name)?.elements[0];
    if (element) {
      goToField(element);
    }
  };

  render(): VNode[] {
    return [
      <ErrorSummary heading={this.summaryHeading ?? textOf(this.host, 'problem')} errors={this.listed} onPick={this.pick} />,
      <p part="status" class="cf-form__status" role="status">
        {this.isSlow ? textOf(this.host, 'checkingAnswers') : ''}
      </p>,
      <slot onSlotchange={this.follow}></slot>,
    ];
  }
}
