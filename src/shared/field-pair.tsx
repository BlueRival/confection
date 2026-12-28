// Base class for a control made of two pickers that give one answer, such as a date and a time. Each picker says what
// is wrong with its own text. This class adds what is wrong with the two together, joins the pair to the form, and
// draws the group around them. It is in a file of its own because Stencil reads the settings of a base class only
// through an import.
import { Method, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfField } from './field';

// A picker of the pair, as this class uses it.
interface PairedPicker extends HTMLElement {
  getProblem(): Promise<string>;
}

// What is wrong with the two answers together. `at` is the picker the user has to go to.
export interface PairProblem {
  text: string;
  at: 0 | 1;
  missing: boolean;
}

export abstract class CfFieldPair extends CfField {
  // Problems show once focus leaves the whole control, so the user can finish both pickers first.
  @State() _left = false;
  // What is wrong with the text of each picker, as the picker says it.
  @State() _own: readonly string[] = ['', ''];
  // Counts the resets. A new count makes new pickers, which start without the text the user typed.
  @State() _resets = 0;

  protected abstract get pairProblem(): PairProblem | null;
  // Reads the answers of the two pickers, after the user changed one.
  protected abstract readPickers(first: HTMLElement, second: HTMLElement): void;

  private get pickers(): PairedPicker[] {
    return [...(this.host.shadowRoot?.querySelectorAll<PairedPicker>('.cf-field-pair__field') ?? [])];
  }

  override get shownError(): string {
    return this.error || (this._left ? (this.pairProblem?.text ?? '') : '');
  }

  /** Shows what is wrong with the two answers, and gives it as texts. It moves no focus. A `form` asks this before it is sent. */
  @Method()
  async showProblems(): Promise<string[]> {
    this._left = true;
    await this.askPickers();
    return [this.pairProblem?.text ?? '', ...this._own].filter(Boolean);
  }

  override componentDidRender(): void {
    super.componentDidRender();
    void this.askPickers();
  }

  // A picker that a page drawn on a server has not started yet has no problem to give.
  private async askPickers(): Promise<void> {
    const own = await Promise.all(this.pickers.map(async (picker) => (await picker.getProblem?.()) ?? ''));
    if (own.join('\n') !== this._own.join('\n')) {
      this._own = own;
    }
  }

  override syncValidity(): void {
    const { pickers, pairProblem } = this;
    const wrong = this._own.findIndex(Boolean);
    const text = this.error || pairProblem?.text || this._own[wrong] || '';
    const anchor = pickers[this.error ? 0 : (pairProblem?.at ?? Math.max(wrong, 0))];
    if (!text || !anchor) {
      this.internals.setValidity({});
    } else if (!this.error && pairProblem?.missing) {
      this.internals.setValidity({ valueMissing: true }, text, anchor);
    } else {
      this.internals.setValidity({ customError: true }, text, anchor);
    }
  }

  formResetCallback(): void {
    this._left = false;
    this._resets += 1;
  }

  protected readonly handlePickerInput = (): void => {
    const [first, second] = this.pickers;
    if (first && second) {
      this.readPickers(first, second);
      this.internals.setFormValue(this.formValue);
      void this.askPickers();
    }
  };

  // The change event of a picker stays inside the shadow root, so the host fires its own.
  protected readonly handlePickerChange = (): void => {
    this.handlePickerInput();
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // Enter in a text field submits the form. Enter that chose a time in the list, or pressed a button, does not.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const typing = event.composedPath()[0] instanceof HTMLInputElement;
    if (event.key !== 'Enter' || event.defaultPrevented || event.isComposing || !typing || !this.form) {
      return;
    }
    event.preventDefault();
    this._left = true;
    this.syncValidity();
    this.form.requestSubmit();
  };

  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (!(next instanceof Node && this.host.shadowRoot?.contains(next))) {
      this._left = true;
    }
  };

  protected renderPair(first: VNode, second: VNode): VNode {
    return (
      <fieldset
        part="group"
        class={{ 'cf-form-field': true, 'cf-field-pair': true, 'cf-form-field--error': Boolean(this.shownError) }}
        disabled={this.disabled}
        aria-describedby={this.describedBy}
      >
        {this.renderLabel('legend')}
        <div class="cf-field-pair__body">
          {this.renderHint()}
          {this.renderError()}
          <div part="fields" class="cf-field-pair__fields" onKeyDown={this.handleKeydown} onFocusout={this.handleFocusout}>
            {first}
            {second}
          </div>
        </div>
      </fieldset>
    );
  }
}
