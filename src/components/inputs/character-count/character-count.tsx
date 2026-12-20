// The remaining characters under a field. It renders the character count inside its shadow root.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { FollowedField } from '../../../shared/followed-field';
import { textOf } from '../../../shared/language/language';

// A screen reader hears the remaining count only when this many characters or fewer remain.
const ANNOUNCE_AT = 20;
// The announcement waits for a pause in typing, so it does not interrupt each keystroke.
const ANNOUNCE_DELAY = 1000;

/**
 * The remaining characters under a field. It counts the field it names with `for`, or the field it wraps. The limit
 * is the `limit` attribute, or else the `maxlength` of the field.
 *
 * @slot - The field to count, when the count wraps it instead of naming it with `for`.
 * @part wrapper - The box that stacks the wrapped field and the count.
 * @part count - The visible count.
 */
@Component({
  tag: 'cf-character-count',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'character-count.css', 'character-count.host.css'],
  shadow: true,
})
export class CfCharacterCount {
  @Element() host!: HTMLElement;

  /** The id of the field to count. */
  @Prop() for?: string;
  /** The most characters allowed. It takes the place of the maxlength of the field. */
  @Prop() limit?: number;

  @State() length = 0;
  @State() fieldLimit: number | null = null;
  @State() announcement = '';

  private readonly field = new FollowedField(
    () => this.host,
    (typed) => this.measure(typed),
  );
  private timer = 0;

  connectedCallback(): void {
    // The field may be later in the document than the count, so look once the document has been read.
    queueMicrotask(() => this.field.attach(this.for));
  }

  disconnectedCallback(): void {
    this.field.detach();
    clearTimeout(this.timer);
  }

  @Watch('for')
  onForChange(): void {
    this.field.attach(this.for);
  }

  // The limit the field names itself: its maxlength attribute, or else its maxlength property.
  private limitOf(field: Element): number | null {
    const attr = field.getAttribute('maxlength');
    if (attr) {
      return Number(attr);
    }
    const property: unknown = Reflect.get(field, 'maxlength');
    return typeof property === 'number' && property ? property : null;
  }

  // Reads the field's text length and its own limit. A key press schedules an announcement, loading the page does not.
  private measure(typing: boolean): void {
    this.length = this.field.value.length;
    this.fieldLimit = this.field.element ? this.limitOf(this.field.element) : null;
    if (!typing) {
      return;
    }
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      const left = this.remaining;
      this.announcement = left !== null && left <= ANNOUNCE_AT ? this.countText : '';
    }, ANNOUNCE_DELAY);
  }

  private get max(): number | null {
    return this.limit || this.fieldLimit || null;
  }

  private get remaining(): number | null {
    return this.max ? this.max - this.length : null;
  }

  private get countText(): string {
    const left = this.remaining;
    if (left === null) {
      return '';
    }
    const n = Math.abs(left);
    return textOf(this.host, left >= 0 ? 'charactersRemaining' : 'charactersTooMany', { count: n });
  }

  private readonly handleSlotChange = (): void => {
    this.field.attach(this.for);
  };

  render() {
    const over = this.remaining !== null && this.remaining < 0;
    return (
      <div part="wrapper" class="cf-character-count__wrapper">
        <slot onSlotchange={this.handleSlotChange}></slot>
        <p part="count" class={{ 'cf-character-count': true, 'cf-character-count--over': over }} aria-hidden="true">
          {this.countText}
        </p>
        <p class="cf-visually-hidden-text" aria-live="polite">
          {this.announcement}
        </p>
      </div>
    );
  }
}
