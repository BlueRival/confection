// Implements components/language-selector/spec.md, spec version 0.1.0. Renders the css-elements select inside its
// shadow root.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { isStored, storedOrNull } from '../../../shared/theme-toggle/theme-toggle.helpers';
import type { Language } from './language-selector.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { languages: [{ code: 'en', label: 'English' }, { code: 'es', label: 'Espanol' }] as Language[] };

/**
 * A control that lists languages by their own names and sets the language of the page. It sets `lang` on the `html`
 * element and fires `bx-language-change`. It does not translate text.
 *
 * `languages` is an array of `{ code, label }`.
 *
 * @fires bx-language-change - The language changed. `detail.code` is the language code and `detail.label` is its name.
 * @part label - The "Language" label.
 * @part select - The native select.
 * @part icon - The chevron.
 */
@Component({
  tag: 'bx-language-selector',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../inputs/select/select.css',
    'language-selector.css', 'language-selector.host.css',
  ],
  shadow: true,
})
export class BxLanguageSelector {
  @Element() host!: HTMLElement;

  /** The languages offered, each with a code and its own name. */
  @Prop({ mutable: true }) languages: Language[] = structuredClone(DEFAULTS.languages);
  /** The code of the chosen language, such as en. */
  @Prop({ reflect: true, mutable: true }) value = '';
  /** The text of the label. */
  @Prop() label = 'Language';
  /** Hides the label and draws a smaller select. */
  @Prop({ reflect: true }) compact = false;
  /** The key under which the choice is kept in the browser. An empty key keeps nothing. */
  @Prop() storageKey = '';
  /** The language changed. `detail.code` is the language code and `detail.label` is its name. */
  @Event({ eventName: 'bx-language-change', bubbles: true, composed: true, cancelable: false }) bxLanguageChange!: EventEmitter<{ code: string; label: string }>;

  componentWillRender(): void {
    applyDefaults<BxLanguageSelector>(this, DEFAULTS);
  }

  connectedCallback(): void {
    applyDefaults<BxLanguageSelector>(this, DEFAULTS);
    const stored = this.storageKey ? storedOrNull(this.storageKey) : null;
    if (stored && this.languages.some((l) => l.code === stored)) {
      this.value = stored;
      document.documentElement.lang = stored;
    } else if (!this.value) {
      const page = document.documentElement.lang;
      this.value = this.languages.some((l) => l.code === page) ? page : this.languages[0]?.code ?? '';
    }
  }

  private readonly handleChange = (event: Event): void => {
    const code = (event.target as HTMLSelectElement).value;
    const language = this.languages.find((l) => l.code === code);
    this.value = code;
    document.documentElement.lang = code;
    if (this.storageKey) isStored(this.storageKey, code);
    this.bxLanguageChange.emit({ code, label: language?.label ?? code });
  };

  render() {
    return (
      <div class="bx-language-selector">
        <label part="label" htmlFor="control" class={{ 'bx-language-selector__label': !this.compact, 'bx-visually-hidden-text': this.compact }}>{this.label}</label>
        <div class="bx-select">
          <select part="select" id="control" class={{ 'bx-select__control': true, 'bx-select__control--sm': this.compact }} onChange={this.handleChange}>
            {this.languages.map((l) => <option class="bx-select__option" lang={l.code} value={l.code} selected={l.code === this.value}>{l.label}</option>)}
          </select>
          <Icon name="chevron-down" class="bx-select__icon" />
        </div>
      </div>
    );
  }
}
