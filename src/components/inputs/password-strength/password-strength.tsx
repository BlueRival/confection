// The rules of a password field, each marked as the password meets it.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { FollowedField } from '../../../shared/followed-field';
import { Icon } from '../../../shared/icon/icon';
import type { PasswordRule } from './password-strength.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { rules: [] as PasswordRule[] };
// The announcement waits for a pause in typing, so it does not interrupt each keystroke.
const ANNOUNCE_DELAY = 1000;

// A pattern that is not a valid regular expression cannot be checked, so its rule stays unmet.
function meets(password: string, rule: PasswordRule): boolean {
  try {
    return new RegExp(rule.pattern, 'u').test(password);
  } catch {
    return false;
  }
}

/**
 * The rules of a password field, each marked as the password meets it. It reads the field it names with `for`, or the
 * field it wraps. It does not keep the password, and it does not guess how hard the password is to crack.
 *
 * @slot - The password field, when this element wraps the field instead of naming it with `for`.
 * @part wrapper - The box that stacks the wrapped field and the rules.
 * @part heading - The line above the rules.
 * @part list - The list of rules.
 * @part rule - Each rule.
 * @part icon - The check mark of a rule that is met.
 */
@Component({
  tag: 'cf-password-strength',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'password-strength.css', 'password-strength.host.css'],
  shadow: true,
})
export class CfPasswordStrength {
  @Element() host!: HTMLElement;

  /** The id of the password field. */
  @Prop() for?: string;
  /** The line above the rules. Without it, the text `passwordRules` of the language of the page: "Your password must have:" in English. */
  @Prop() heading?: string;
  /** The rules, in the order they are shown. */
  @Prop({ mutable: true }) rules: PasswordRule[] = [];

  // Only whether each rule is met is kept, never the password.
  @State() met: readonly boolean[] = [];
  @State() announcement = '';

  private readonly field = new FollowedField(
    () => this.host,
    (typed) => this.check(typed),
  );
  private timer = 0;

  connectedCallback(): void {
    // The field may be later in the document than the rules, so look once the document has been read.
    queueMicrotask(() => this.field.attach(this.for));
  }

  disconnectedCallback(): void {
    this.field.detach();
    clearTimeout(this.timer);
  }

  componentWillRender(): void {
    applyDefaults<CfPasswordStrength>(this, DEFAULTS);
  }

  @Watch('for')
  onForChange(): void {
    this.field.attach(this.for);
  }

  @Watch('rules')
  onRulesChange(): void {
    this.check(false);
  }

  // Typing schedules an announcement. Loading the page does not.
  private check(typed: boolean): void {
    const password = this.field.value;
    this.met = (this.rules ?? []).map((rule) => password !== '' && meets(password, rule));
    if (!typed) {
      return;
    }
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      this.announcement = this.summary;
    }, ANNOUNCE_DELAY);
  }

  private get summary(): string {
    const count = this.met.filter(Boolean).length;
    return textOf(this.host, count === this.met.length ? 'passwordMeetsAll' : 'passwordMeetsSome', { met: count, count: this.met.length });
  }

  private readonly handleSlotChange = (): void => {
    this.field.attach(this.for);
  };

  private renderRule(rule: PasswordRule, met: boolean) {
    return (
      <li part="rule" class={{ 'cf-password-strength__rule': true, 'cf-password-strength__rule--met': met }}>
        <span class="cf-password-strength__mark" aria-hidden="true">
          {met ? <Icon name="check" class="cf-password-strength__icon" /> : null}
        </span>
        <span>
          {rule.text}
          <span class="cf-visually-hidden-text">{met ? ', met' : ', not met yet'}</span>
        </span>
      </li>
    );
  }

  render() {
    return (
      <div part="wrapper" class="cf-password-strength">
        <slot onSlotchange={this.handleSlotChange}></slot>
        {this.rules.length > 0 ? (
          <div>
            <p part="heading" id="heading" class="cf-password-strength__heading">
              {this.heading ?? textOf(this.host, 'passwordRules')}
            </p>
            <ul part="list" class="cf-password-strength__rules" role="list" aria-labelledby="heading">
              {this.rules.map((rule, i) => this.renderRule(rule, this.met[i] ?? false))}
            </ul>
          </div>
        ) : null}
        <p class="cf-visually-hidden-text" aria-live="polite">
          {this.announcement}
        </p>
      </div>
    );
  }
}
