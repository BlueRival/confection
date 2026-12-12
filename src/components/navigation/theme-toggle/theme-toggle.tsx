// Implements components/theme-toggle/spec.md, spec version 0.1.0. Renders the css-elements theme toggle inside its
// shadow root.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { THEME_OPTIONS, applyTheme, isStored, storedOrNull, themeNamed } from '../../../shared/theme-toggle/theme-toggle.helpers';
import type { ThemeChoice } from '../../../shared/theme-toggle/theme-toggle.helpers';

/**
 * A group of 3 choices that sets the page theme: light, dark, or the setting of the device. It sets `data-theme` on
 * the `html` element (and removes it for "System") and saves the choice in `localStorage`.
 *
 * @fires bx-theme-change - The theme changed. `detail.value` is `light`, `dark`, or `system`. `detail.resolved` is
 *   `light` or `dark`, the theme in effect.
 * @part group - The fieldset around the options.
 * @part legend - The legend, "Theme" by default.
 * @part option - One radio option with its label.
 * @part input - The native radio input.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-theme-toggle',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'theme-toggle.css', 'theme-toggle.host.css'],
  shadow: true,
})
export class BxThemeToggle {
  @Element() host!: HTMLElement;

  /** The chosen theme: light, dark, or system. */
  @Prop({ reflect: true, mutable: true }) value: '' | ThemeChoice = '';
  /** The text of the legend. */
  @Prop() label = 'Theme';
  /** Hides the legend and draws the options closer together. */
  @Prop({ reflect: true }) compact = false;
  /** The key under which the choice is kept in the browser. */
  @Prop() storageKey = 'bx-theme';
  /** The theme changed. `detail.value` is `light`, `dark`, or `system`. `detail.resolved` is `light` or `dark`, the theme in effect. */
  @Event({ eventName: 'bx-theme-change', bubbles: true, composed: true, cancelable: false }) bxThemeChange!: EventEmitter<{ value: ThemeChoice; resolved: 'light' | 'dark' }>;

  private readonly uid = `bx-theme-toggle-${Math.random().toString(36).slice(2, 8)}`;

  connectedCallback(): void {
    const stored = themeNamed(storedOrNull(this.storageKey));
    if (stored) {
      this.value = stored;
      applyTheme(stored);
    } else if (!themeNamed(this.value)) {
      const current = document.documentElement.dataset.theme;
      this.value = current === 'light' || current === 'dark' ? current : 'system';
    }
  }

  private resolved(): 'light' | 'dark' {
    if (this.value === 'light' || this.value === 'dark') return this.value;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private choose(value: ThemeChoice): void {
    if (value === this.value) return;
    this.value = value;
    applyTheme(value);
    isStored(this.storageKey, value);
    this.bxThemeChange.emit({ value, resolved: this.resolved() });
  }

  private renderOption([value, text]: readonly [ThemeChoice, string]) {
    return (
      <label part="option" class={{ 'bx-theme-toggle__option': true, 'bx-theme-toggle__option--selected': this.value === value }}>
        <input part="input" class="bx-theme-toggle__input" type="radio" name={this.uid} value={value}
          checked={this.value === value} onChange={() => this.choose(value)} />
        <span class="bx-theme-toggle__face"><Icon name="check" class="bx-theme-toggle__check" />{text}</span>
      </label>
    );
  }

  render() {
    return (
      <fieldset part="group" class={{ 'bx-theme-toggle': true, 'bx-theme-toggle--compact': this.compact }}>
        <legend part="legend" class={this.compact ? 'bx-visually-hidden-text' : 'bx-theme-toggle__legend'}>{this.label}</legend>
        <div class="bx-theme-toggle__options">
          {THEME_OPTIONS.map((option) => this.renderOption(option))}
        </div>
      </fieldset>
    );
  }
}
