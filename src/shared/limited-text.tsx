// Base class for a field that takes free text and can have a limit: the count of its characters, and what happens at the limit. It is in a file of its own
// because Stencil reads the settings of a base class only through an import.
import { Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { cutTo } from './cut-text';
import type { NativeControl } from './field';
import { CfTextControl } from './text-control';
import { textOf } from './language/language';

// A screen reader hears how many characters remain only when this many or fewer do.
const ANNOUNCE_AT = 20;
// It hears it after a pause in typing, so that no key press interrupts it.
const ANNOUNCE_DELAY = 1000;

export abstract class CfLimitedText extends CfTextControl {
  /** The most characters accepted. `over-limit` says what happens to more. */
  @Prop() maxlength?: number;
  /** Shows how many characters are left under the box: off, always, or over, which shows it only while the text is too long. It needs `maxlength`. */
  @Prop({ reflect: true }) characterCount: 'off' | 'always' | 'over' = 'off';
  /** What happens to text over `maxlength`: warn keeps it and shows an error, stop cuts it off and says how much was cut. */
  @Prop({ reflect: true }) overLimit: 'warn' | 'stop' = 'warn';

  @State() announcement = '';
  /** How many characters the last key or paste lost. */
  @State() cut = 0;

  private announceTimer: ReturnType<typeof setTimeout> | undefined;

  disconnectedCallback(): void {
    clearTimeout(this.announceTimer);
  }

  private get remaining(): number | null {
    return this.maxlength ? this.maxlength - (this.value ?? '').length : null;
  }

  private get isOver(): boolean {
    return (this.remaining ?? 0) < 0;
  }

  override get shownError(): string {
    return this.error || (this.isOver ? textOf(this.host, 'shortenTo', { count: this.maxlength ?? 0 }) : '');
  }

  override get problem(): string {
    return this.isOver ? textOf(this.host, 'shortenTo', { count: this.maxlength ?? 0 }) : super.problem;
  }

  protected override copyValidity(control: NativeControl): void {
    super.copyValidity(control);
    if (this.isOver && !this.error && control.validity?.valid) {
      this.internals.setValidity({ tooLong: true }, this.shownError, control);
    }
  }

  private get countText(): string {
    const left = this.remaining ?? 0;
    return textOf(this.host, left >= 0 ? 'charactersRemaining' : 'charactersTooMany', { count: Math.abs(left) });
  }

  private get showsCount(): boolean {
    return this.remaining !== null && (this.characterCount === 'always' || (this.characterCount === 'over' && this.isOver));
  }

  private get cutText(): string {
    return this.cut > 0 ? textOf(this.host, 'charactersCut', { count: this.cut }) : '';
  }

  // While a person composes a character, such as in Chinese, the text in the box is not final, so nothing is cut until it is.
  protected readonly handleLimitedInput = (event: InputEvent | CompositionEvent): void => {
    const isComposing = 'isComposing' in event && event.isComposing;
    if (this.overLimit === 'stop' && this.maxlength && !isComposing && this.control) {
      const cut = cutTo(this.control, this.maxlength);
      // Firefox tells of a composed text twice. The second time nothing is new, so what the first time cut still holds.
      this.cut = cut === 0 && this.control.value === this.value ? this.cut : cut;
    }
    this.handleInput(event);
    this.announce();
  };

  // What was cut is said at once, because it is lost. How much is left waits for a pause.
  private announce(): void {
    clearTimeout(this.announceTimer);
    this.announcement = this.cutText;
    if (this.cut === 0) {
      this.announceTimer = setTimeout(() => {
        const isNear = this.showsCount && (this.remaining ?? 0) <= ANNOUNCE_AT;
        this.announcement = isNear || this.isOver ? this.countText : '';
      }, ANNOUNCE_DELAY);
    }
  }

  /** The count, what was cut, and what a screen reader hears of them, for the place under the box. */
  protected renderLimit(): (VNode | null)[] | null {
    if (!this.maxlength) {
      return null;
    }
    return [
      this.showsCount ? (
        <p part="count" class={{ 'cf-character-count': true, 'cf-character-count--over': this.isOver }} aria-hidden="true">
          {this.countText}
        </p>
      ) : null,
      this.cut > 0 ? (
        <p part="cut" class="cf-character-count cf-character-count--over" aria-hidden="true">
          {this.cutText}
        </p>
      ) : null,
      <p class="cf-visually-hidden-text" aria-live="polite">
        {this.announcement}
      </p>,
    ];
  }
}
