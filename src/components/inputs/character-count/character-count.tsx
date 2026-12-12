// The remaining characters under a field. It renders the character count inside its shadow root.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';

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
  tag: 'bx-character-count',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'character-count.css', 'character-count.host.css'],
  shadow: true,
})
export class BxCharacterCount {
  @Element() host!: HTMLElement;

  /** The id of the field to count. */
  @Prop() for?: string;
  /** The most characters allowed. It takes the place of the maxlength of the field. */
  @Prop() limit?: number;

  @State() length = 0;
  @State() fieldLimit: number | null = null;
  @State() announcement = '';

  private field: Element | null = null;
  private timer = 0;
  private readonly listener = (): void => this.measure(true);

  connectedCallback(): void {
    // The field may be later in the document than the count, so look once the document has been read.
    queueMicrotask(() => this.attach());
  }

  disconnectedCallback(): void {
    this.detach();
    clearTimeout(this.timer);
  }

  @Watch('for')
  onForChange(): void {
    this.attach();
  }

  private detach(): void {
    this.field?.removeEventListener('input', this.listener);
    this.field?.removeEventListener('change', this.listener);
    this.field = null;
  }

  // The field is the element named by `for`, or the field inside the slot.
  private findField(): Element | null {
    if (this.for) {
      // The root of an element that is on a page is the document or a shadow root.
      return this.host.isConnected ? (this.host.getRootNode() as Document | ShadowRoot).getElementById(this.for) : null;
    }
    const slotted = this.host.shadowRoot?.querySelector('slot')?.assignedElements({ flatten: true }) ?? [];
    for (const el of slotted) {
      if (el.matches('input, textarea, [name], bx-text-input, bx-textarea')) return el;
      const inner = el.querySelector('input, textarea, bx-text-input, bx-textarea');
      if (inner) return inner;
    }
    return null;
  }

  private attach(): void {
    const field = this.findField();
    if (field === this.field) { this.measure(false); return; }
    this.detach();
    this.field = field;
    if (field) {
      field.addEventListener('input', this.listener);
      field.addEventListener('change', this.listener);
    }
    this.measure(false);
  }

  // The limit the field names itself: its maxlength attribute, or else its maxlength property.
  private limitOf(field: Element): number | null {
    const attr = field.getAttribute('maxlength');
    if (attr) return Number(attr);
    const property: unknown = Reflect.get(field, 'maxlength');
    return typeof property === 'number' && property ? property : null;
  }

  // Reads the field's text length and its own limit. A key press schedules an announcement, loading the page does not.
  private measure(typing: boolean): void {
    const field = this.field;
    const value: unknown = field ? Reflect.get(field, 'value') : undefined;
    this.length = field ? String(value ?? '').length : 0;
    this.fieldLimit = field ? this.limitOf(field) : null;
    if (!typing) return;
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
    if (left === null) return '';
    const n = Math.abs(left);
    const noun = n === 1 ? 'character' : 'characters';
    return left >= 0 ? `${n} ${noun} remaining` : `${n} ${noun} too many`;
  }

  private readonly handleSlotChange = (): void => {
    this.attach();
  };

  render() {
    const over = this.remaining !== null && this.remaining < 0;
    return (
      <div part="wrapper" class="bx-character-count__wrapper">
        <slot onSlotchange={this.handleSlotChange}></slot>
        <p part="count" class={{ 'bx-character-count': true, 'bx-character-count--over': over }} aria-hidden="true">{this.countText}</p>
        <p class="bx-visually-hidden-text" aria-live="polite">{this.announcement}</p>
      </div>
    );
  }
}
