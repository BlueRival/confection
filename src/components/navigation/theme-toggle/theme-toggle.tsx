// Implements components/theme-toggle/spec.md, spec version 0.1.0. Renders the css-elements theme toggle inside its
// shadow root.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { THEME_OPTIONS, applyTheme, isStored, pageTheme, storedOrNull, themeNamed } from '../../../shared/theme-toggle/theme-toggle.helpers';
import type { ThemeChoice } from '../../../shared/theme-toggle/theme-toggle.helpers';
import { values } from '../../../generated/values';
import { textOf } from '../../../shared/language/language';

// How many theme toggles the page has made. Each takes the next number, so the name of its radio group is its own.
let toggles = 0;

/**
 * A group of 3 choices that sets the page theme: light, dark, or the setting of the device. It sets `data-theme` on
 * the `html` element (for "System" it removes it, or sets `system` when the config of the library has dark as its default) and saves the choice in `localStorage`.
 *
 * @fires cf-theme-change - The theme changed. `detail.value` is `light`, `dark`, or `system`. `detail.resolved` is
 *   `light` or `dark`, the theme in effect.
 * @part group - The fieldset around the options.
 * @part legend - The legend, "Theme" by default.
 * @part option - One radio option with its label.
 * @part input - The native radio input.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-theme-toggle',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'theme-toggle.css', 'theme-toggle.host.css'],
  shadow: true,
})
export class CfThemeToggle {
  @Element() host!: HTMLElement;

  /** The chosen theme: light, dark, or system. */
  @Prop({ reflect: true, mutable: true }) value: '' | ThemeChoice = '';
  /** The text of the legend. Without it, the text `theme` of the language of the page: "Theme" in English. */
  @Prop() label?: string;
  /** Hides the legend and draws the options closer together. */
  @Prop({ reflect: true }) compact = false;
  /** The key under which the choice is kept in the browser. */
  @Prop() storageKey = 'cf-theme';
  /** The theme changed. `detail.value` is `light`, `dark`, or `system`. `detail.resolved` is `light` or `dark`, the theme in effect. */
  @Event({ eventName: 'cf-theme-change', bubbles: true, composed: true, cancelable: false }) cfThemeChange!: EventEmitter<{
    value: ThemeChoice;
    resolved: 'light' | 'dark';
  }>;

  private readonly uid = `cf-theme-toggle-${++toggles}`;

  connectedCallback(): void {
    const stored = themeNamed(storedOrNull(this.storageKey));
    if (stored) {
      this.value = stored;
      applyTheme(stored, values.theme.default);
    } else if (!themeNamed(this.value)) {
      this.value = pageTheme(values.theme.default);
    }
  }

  private resolved(): 'light' | 'dark' {
    if (this.value === 'light' || this.value === 'dark') {
      return this.value;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private choose(value: ThemeChoice): void {
    if (value === this.value) {
      return;
    }
    this.value = value;
    applyTheme(value, values.theme.default);
    isStored(this.storageKey, value);
    this.cfThemeChange.emit({ value, resolved: this.resolved() });
  }

  private renderOption(value: ThemeChoice) {
    return (
      <label part="option" class={{ 'cf-theme-toggle__option': true, 'cf-theme-toggle__option--selected': this.value === value }}>
        <input
          part="input"
          class="cf-theme-toggle__input"
          type="radio"
          name={this.uid}
          value={value}
          checked={this.value === value}
          onChange={() => this.choose(value)}
        />
        <span class="cf-theme-toggle__face">
          <Icon name="check" class="cf-theme-toggle__check" />
          {textOf(this.host, value)}
        </span>
      </label>
    );
  }

  render() {
    return (
      <fieldset part="group" class={{ 'cf-theme-toggle': true, 'cf-theme-toggle--compact': this.compact }}>
        <legend part="legend" class={this.compact ? 'cf-visually-hidden-text' : 'cf-theme-toggle__legend'}>
          {this.label ?? textOf(this.host, 'theme')}
        </legend>
        <div class="cf-theme-toggle__options">{THEME_OPTIONS.map((option) => this.renderOption(option))}</div>
      </fieldset>
    );
  }
}
