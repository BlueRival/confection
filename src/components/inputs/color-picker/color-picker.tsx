// A field for a color, with a button that opens an area and sliders to set it. It renders the form field, the text input, the popup of the date picker, and the slider inside its shadow root.
import { AttachInternals, Component, Element, Listen, Method, Prop, State, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { fieldText, targetOf } from '../../../shared/event-target';
import type { NativeControl } from '../../../shared/field';
import { textOf } from '../../../shared/language/language';
import { liveValue } from '../../../shared/live';
import { placePopup } from '../../../shared/popup';
import { CfTextControl } from '../../../shared/text-control';
import { hexOf, partsFor, readColor, stepOf, within } from './color-picker.helpers';
import type { Shade } from './color-picker.helpers';
import type { ColorChoice } from './color-picker.types';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';

const EXAMPLE = '#3366cc';
// Where the area and the sliders stand while the field is empty.
const START: Shade = { hue: 220, strength: 0.75, brightness: 0.8, opacity: 1 };
const HUES = [0, 60, 120, 180, 240, 300, 360].map((hue) => hexOf({ hue, strength: 1, brightness: 1, opacity: 1 })).join(', ');
const percent = (part: number): string => `${Math.round(part * 100)}%`;

/** One slider of the popup: its name, its highest number, its number now, and how the number is said. */
interface Track {
  readonly part: 'hue' | 'opacity';
  readonly label: string;
  readonly max: number;
  readonly now: number;
  readonly said: string;
  readonly rail: string;
}

/**
 * A field for a color. The user types or pastes a code, such as `#3366cc` or `rgb(51 102 204)`, or opens a popup with an area for how strong and
 * how bright the color is, a slider for its hue, and colors to choose from. With `opacity` a second slider sets how opaque the color is. The control
 * submits a hex code of 6 digits, or of 8 digits when the color is not fully opaque.
 *
 * @fires input - While the user types or moves a control.
 * @fires change - When the user commits a color, by leaving the field, letting go of a control, or choosing one of the colors.
 * @part field - The form field around the label, hint, error, and input.
 * @part input - The native text input.
 * @part button - The button that shows the color and opens the popup.
 * @part popup - The popup that holds the area, the sliders, and the colors.
 * @part area - The area for how strong and how bright the color is.
 * @part thumb - The mark in the area at the color that is set.
 * @part hue - The slider for the hue.
 * @part opacity - The slider for the opacity, with `opacity`.
 * @part choice - One of the colors to choose from.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-color-picker',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    '../date-picker/date-picker.css',
    '../slider/slider.css',
    'color-picker.css',
    '../../../shared/floating-label.css',
    'color-picker.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfColorPicker extends CfTextControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The colors to choose from, as a list of `{ value, label }`: a color code, and its name in words. */
  @Prop() colors: readonly ColorChoice[] = [];
  /** Adds a slider for how opaque the color is. Without it a code of a transparent color is refused. */
  @Prop() opacity = false;
  /** Makes the field fill the width of its container. */
  @Prop({ reflect: true }) fullWidth = false;
  /** Whether the popup is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _text = '';
  @State() _touched = false;
  @State() _above = false;
  @State() _end = false;
  // The color as its parts. The code alone would lose the hue of a gray and the strength of black.
  @State() shade: Shade = START;

  // The value that the text and the parts were made from.
  private writtenFor = '';
  private placeWanted = false;
  private focusWanted = false;

  constructor() {
    super();
    applyDefaults<CfColorPicker>(this, { colors: [] });
  }

  private stopPresses?: () => void;

  private readonly outsidePointer = (path: PressPath): void => {
    if (this.open && !path.includes(this.host)) {
      this.closePopup();
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.stopPresses = watchPresses(this.outsidePointer);
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
  }

  private find(selector: string): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>(selector) ?? null;
  }

  // The parts of a code that this field takes, or null.
  private read(code: string): Shade | null {
    const shade = readColor(code);
    return shade && (this.opacity || shade.opacity === 1) ? shade : null;
  }

  // A color that the page sets fills the text and the parts.
  componentWillRender(): void {
    applyDefaults<CfColorPicker>(this, { colors: [] });
    if (this.value !== this.writtenFor) {
      this.writtenFor = this.value;
      this._text = this.value;
      this.shade = partsFor(this.read(this.value), this.shade) ?? START;
    }
  }

  override get problem(): string {
    return this._text.trim() && !this.read(this._text) ? textOf(this.host, 'colorFormat', { example: EXAMPLE }) : '';
  }

  override get shownError(): string {
    return this.error || (this._touched ? this.problem : '');
  }

  protected override get shownHint(): string {
    return [this.hint, textOf(this.host, 'colorHint', { example: EXAMPLE })].filter(Boolean).join(' ');
  }

  protected override get isEmpty(): boolean {
    return !this._text;
  }

  protected override copyValidity(control: NativeControl): void {
    const problem = this.error || this.problem;
    if (problem) {
      this.internals.setValidity({ customError: true }, problem, control);
    } else if (this.required && !this.value) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, 'enterColor'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  @Watch('open')
  onOpenChange(): void {
    this.placeWanted = this.open;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const [popup, field] = [this.find('#popup'), this.find('.cf-date-picker__field')];
    if (this.placeWanted && popup && field) {
      ({ above: this._above, end: this._end } = placePopup(popup, field));
    }
    this.placeWanted = false;
    if (this.focusWanted) {
      this.focusWanted = false;
      this.find('#strength')?.focus();
    }
  }

  // A reset also clears text that gave no value, which a change of the value alone would not.
  override formResetCallback(): void {
    super.formResetCallback();
    this.write(this.value);
    this._touched = false;
  }

  /** Opens the popup and moves focus into it, unless the field is disabled or the popup is open. */
  @Method()
  async show(): Promise<void> {
    if (!this.disabled && !this.open) {
      this.open = true;
      this.focusWanted = true;
    }
  }

  /** Closes the popup. With `restoreFocus`, focus returns to the button that opened it. */
  @Method()
  async close(options: { restoreFocus?: boolean } = {}): Promise<void> {
    this.closePopup(options);
  }

  private closePopup({ restoreFocus = false }: { restoreFocus?: boolean } = {}): void {
    if (this.open && restoreFocus) {
      this.find('.cf-date-picker__button')?.focus();
    }
    this.open = false;
  }

  private write(code: string): void {
    this.value = code;
    this.writtenFor = code;
    this._text = code;
    this.shade = this.read(code) ?? START;
  }

  // The user moved a control: the code follows the parts.
  private mix(parts: Partial<Shade>): void {
    this.shade = { ...this.shade, ...parts };
    this.value = hexOf(this.shade);
    this.writtenFor = this.value;
    this._text = this.value;
    this.internals.setFormValue(this.formValue);
  }

  private tell(...names: readonly ('input' | 'change')[]): void {
    for (const name of names) {
      this.host.dispatchEvent(new Event(name, { bubbles: true, composed: name === 'input' }));
    }
  }

  private readonly handleFieldInput = (event: Event): void => {
    this._text = fieldText(event);
    const shade = this.read(this._text);
    this.shade = shade ?? this.shade;
    this.value = shade ? hexOf(shade) : '';
    this.writtenFor = this.value;
    this.internals.setFormValue(this.formValue);
  };

  // The code is written in full once the person is done with it. A text that is no color stays, so it can be corrected.
  private settle(): void {
    this._touched = true;
    this._text = this.value || this._text;
  }

  private readonly handleFieldChange = (): void => {
    this.settle();
    this.tell('change');
  };

  // Enter submits the form, as it does in a native single-line input. Alt+Arrow Down opens the popup.
  private readonly handleInputKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      void this.show();
    } else if (event.key === 'Enter') {
      this.settle();
      this.submitOnEnter(event);
    }
  };

  @Listen('keydown')
  handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.open) {
      event.stopPropagation();
      this.closePopup({ restoreFocus: true });
    }
  }

  // The popup closes when the focus moves to another element of the page. Focus that goes to nothing leaves it open.
  @Listen('focusout')
  handleFocusout(event: FocusEvent): void {
    const next = event.relatedTarget;
    if (next instanceof Node && !this.host.shadowRoot?.contains(next)) {
      this.closePopup();
    }
  }

  private readonly handleToggle = (): void => {
    if (this.open) {
      this.closePopup();
    } else {
      void this.show();
    }
  };

  private readonly takePoint = (event: PointerEvent): void => {
    const box = targetOf(event, HTMLElement).getBoundingClientRect();
    this.mix({
      strength: within((event.clientX - box.left) / box.width, 0, 1),
      brightness: 1 - within((event.clientY - box.top) / box.height, 0, 1),
    });
    this.tell('input');
  };

  private readonly handleAreaDown = (event: PointerEvent): void => {
    if (event.button !== 0) {
      return;
    }
    // The browser would move the focus to nothing.
    event.preventDefault();
    this.find('#strength')?.focus();
    targetOf(event, HTMLElement).setPointerCapture(event.pointerId);
    this.takePoint(event);
  };

  private readonly handleAreaMove = (event: PointerEvent): void => {
    if (targetOf(event, HTMLElement).hasPointerCapture(event.pointerId)) {
      this.takePoint(event);
    }
  };

  private readonly handleAreaUp = (): void => {
    this.tell('change');
  };

  // The arrow keys move the color both ways, and the focus goes to the direction that moved, so a screen reader says its value.
  private readonly handleAreaKeydown = (event: KeyboardEvent): void => {
    const step = stepOf(event.key, event.shiftKey);
    if (!step) {
      return;
    }
    event.preventDefault();
    const [strength, brightness] = step;
    this.mix({ strength: within(this.shade.strength + strength, 0, 1), brightness: within(this.shade.brightness + brightness, 0, 1) });
    this.find(strength === 0 ? '#brightness' : '#strength')?.focus();
    this.tell('input', 'change');
  };

  // Home, End, and the ways of a screen reader reach the native slider itself.
  private readonly handlePart = (event: Event): void => {
    const { id, valueAsNumber } = targetOf(event, HTMLInputElement);
    this.mix({ [id]: id === 'hue' ? valueAsNumber : valueAsNumber / 100 });
  };

  private readonly handlePartChange = (): void => {
    this.tell('change');
  };

  private choose(code: string): void {
    const shade = this.read(code);
    if (shade) {
      this.mix(shade);
      this.tell('input', 'change');
    }
  }

  private renderField(): VNode {
    return (
      <div class="cf-date-picker__field">
        <input
          part="input"
          id="control"
          class="cf-text-input cf-date-picker__input"
          type="text"
          dir="ltr"
          autocomplete="off"
          spellcheck={false}
          name={this.name || undefined}
          value={this._text}
          ref={liveValue(this._text)}
          required={this.required}
          disabled={this.disabled}
          aria-invalid={this.shownError ? 'true' : undefined}
          aria-describedby={this.describedBy}
          onInput={this.handleFieldInput}
          onChange={this.handleFieldChange}
          onKeyDown={this.handleInputKeydown}
        />
        <button
          part="button"
          type="button"
          class="cf-date-picker__button"
          disabled={this.disabled}
          aria-haspopup="dialog"
          aria-expanded={this.open ? 'true' : 'false'}
          aria-controls="popup"
          aria-label={this.value ? textOf(this.host, 'changeColor', { color: this.value }) : textOf(this.host, 'chooseColor')}
          onClick={this.handleToggle}
        >
          <span class="cf-color-picker__sample cf-color-picker__ground">
            <span class="cf-color-picker__fill" style={{ background: this.value || 'transparent' }}></span>
          </span>
        </button>
      </div>
    );
  }

  private renderAxis(id: 'strength' | 'brightness', label: string): VNode {
    const now = Math.round(this.shade[id] * 100);
    return (
      <input
        id={id}
        class="cf-color-picker__axis"
        type="range"
        min="0"
        max="100"
        value={String(now)}
        ref={liveValue(String(now))}
        aria-label={label}
        aria-valuetext={percent(this.shade[id])}
        onInput={this.handlePart}
        onChange={this.handlePartChange}
        onKeyDown={this.handleAreaKeydown}
      />
    );
  }

  // The area runs from white to the hue, and from the top to black.
  private renderArea(): VNode {
    const { hue, strength, brightness } = this.shade;
    const pure = hexOf({ hue, strength: 1, brightness: 1, opacity: 1 });
    const background = `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${pure})`;
    const place = { left: percent(strength), top: percent(1 - brightness), background: hexOf({ ...this.shade, opacity: 1 }) };
    return (
      <div
        part="area"
        class="cf-color-picker__area"
        style={{ background }}
        onPointerDown={this.handleAreaDown}
        onPointerMove={this.handleAreaMove}
        onPointerUp={this.handleAreaUp}
      >
        {this.renderAxis('strength', textOf(this.host, 'colorStrength'))}
        {this.renderAxis('brightness', textOf(this.host, 'colorBrightness'))}
        <span part="thumb" class="cf-color-picker__thumb" style={place}></span>
      </div>
    );
  }

  private renderTrack({ part, label, max, now, said, rail }: Track): VNode {
    return (
      <div class="cf-slider__track" dir="ltr">
        <span class="cf-color-picker__rail cf-color-picker__ground">
          <span class="cf-color-picker__fill" style={{ background: `linear-gradient(to right, ${rail})` }}></span>
        </span>
        <input
          part={part}
          id={part}
          class="cf-slider__input"
          type="range"
          min="0"
          max={String(max)}
          value={String(now)}
          ref={liveValue(String(now))}
          aria-label={label}
          aria-valuetext={said}
          onInput={this.handlePart}
          onChange={this.handlePartChange}
        />
      </div>
    );
  }

  private get tracks(): readonly Track[] {
    const { hue, opacity } = this.shade;
    const [solid, none] = [1, 0].map((n) => hexOf({ ...this.shade, opacity: n }));
    const degrees = Math.round(hue);
    const hues: Track = { part: 'hue', label: textOf(this.host, 'colorHue'), max: 360, now: degrees, said: `${degrees}°`, rail: HUES };
    const label = textOf(this.host, 'colorOpacity');
    const clear: Track = { part: 'opacity', label, max: 100, now: Math.round(opacity * 100), said: percent(opacity), rail: `${none}, ${solid}` };
    return this.opacity ? [hues, clear] : [hues];
  }

  private renderChoices(): VNode | null {
    return this.colors.length > 0 ? (
      <ul class="cf-color-picker__choices" aria-label={textOf(this.host, 'colorChoices')}>
        {this.colors.map(({ value, label }) => {
          const shade = readColor(value);
          return (
            <li key={value}>
              <button
                part="choice"
                type="button"
                class="cf-color-picker__choice cf-color-picker__ground"
                aria-label={label}
                aria-pressed={shade && this.value === hexOf(shade) ? 'true' : 'false'}
                onClick={() => {
                  this.choose(value);
                }}
              >
                <span class="cf-color-picker__fill" style={{ background: value }}></span>
              </button>
            </li>
          );
        })}
      </ul>
    ) : null;
  }

  // The colors and the sliders run from left to right in every language, as their pictures do.
  private renderPopup(): VNode {
    return (
      <div part="popup" id="popup" class="cf-date-picker__popup" role="dialog" aria-label={textOf(this.host, 'chooseColor')} tabindex="-1">
        <div class="cf-color-picker__panel">
          <div class="cf-color-picker__panel" dir="ltr">
            {this.renderArea()}
            {this.tracks.map((track) => this.renderTrack(track))}
          </div>
          {this.renderChoices()}
        </div>
      </div>
    );
  }

  render(): VNode {
    const picker = {
      'cf-date-picker': true,
      'cf-date-picker--open': this.open,
      'cf-date-picker--above': this._above,
      'cf-date-picker--end': this._end,
      'cf-date-picker--full-width': this.fullWidth,
    };
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderAbove()}
        <div class={picker}>
          {this.renderBox(this.renderField())}
          {this.renderPopup()}
        </div>
      </div>
    );
  }
}
