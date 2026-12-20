// A rating in stars: a radio group that the user answers, or a rating that is only shown.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { CfFormControl } from '../../../shared/form-control';
import { Icon } from '../../../shared/icon/icon';
import { fillOf, ratingOf, starsOf } from './rating-input.helpers';
import { textOf as textIn } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { words: [] as string[] };

/**
 * A rating in stars. Each star is a native radio button, so the arrow keys move and select as they do in any browser.
 * With `readonly` it shows a rating, such as the average of many, and takes no answer.
 *
 * @fires input - Native input event, when the rating changes.
 * @fires change - When the user chooses or clears a rating.
 * @part group - The fieldset, or the box of a rating that is only shown.
 * @part stars - The row of stars.
 * @part star - Each star.
 * @part input - A native radio button.
 * @part text - The rating in words, beside the stars.
 * @part clear - The button that takes the rating away.
 * @part icon - Each star shape.
 */
@Component({
  tag: 'cf-rating-input',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../../actions/button/button.css',
    'rating-input.css',
    'rating-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfRatingInput extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The number of stars, from 2 to 10. */
  @Prop() max = 5;
  /** What each rating means, from one star up, for example "Very poor" to "Very good". */
  @Prop({ mutable: true }) words: string[] = [];
  /** Shows the rating and takes no answer. The value can then have a decimal, such as 4.3. */
  @Prop({ reflect: true }) readonly = false;

  // The star that holds focus, or the first one. The validity and the error anchor on it.
  override get control(): HTMLInputElement | null {
    const radios = Array.from(this.host.shadowRoot?.querySelectorAll<HTMLInputElement>('input[type="radio"]') ?? []);
    return radios.find((radio) => radio.checked) ?? radios[0] ?? null;
  }

  // A rating that is not given submits nothing, as native radio buttons do.
  override get formValue(): string | null {
    return this.value || null;
  }

  componentWillRender(): void {
    applyDefaults<CfRatingInput>(this, DEFAULTS);
  }

  private get stars(): readonly number[] {
    return Array.from({ length: starsOf(this.max) }, (_, index) => index + 1);
  }

  private textOf(rating: number): string {
    const word = this.words[rating - 1];
    return textIn(this.host, word ? 'ratingWithWord' : 'rating', { rating, count: this.stars.length, word: word ?? '' });
  }

  // The button goes away with the rating, so focus moves to the stars first.
  private readonly clear = (): void => {
    this.value = '';
    this.internals.setFormValue(null);
    this.host.shadowRoot?.querySelector<HTMLInputElement>('input')?.focus();
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  private renderStar(star: number, rating: number) {
    return (
      <span part="star" class={{ 'cf-rating-input__star': true, 'cf-rating-input__star--on': star <= rating }}>
        <input
          part="input"
          class="cf-rating-input__input"
          type="radio"
          name="rating"
          value={String(star)}
          checked={star === rating}
          aria-label={this.textOf(star)}
          disabled={this.disabled}
          required={this.required}
          onInput={this.handleInput}
          onChange={this.handleChange}
        />
        <Icon name="star" class="cf-rating-input__icon" />
      </span>
    );
  }

  private renderShownStar(star: number, rating: number) {
    return (
      <span part="star" class="cf-rating-input__star">
        <Icon name="star" class="cf-rating-input__icon" />
        <span class="cf-rating-input__fill" style={{ inlineSize: `${fillOf(star, rating)}%` }}>
          <Icon name="star" class="cf-rating-input__icon" />
        </span>
      </span>
    );
  }

  private renderShown(rating: number | null) {
    return (
      <div part="group" class="cf-rating-input cf-rating-input--readonly">
        {this.label ? <p class={`cf-form-field__label${this.hideLabel ? ' cf-visually-hidden-text' : ''}`}>{this.label}</p> : null}
        <div class="cf-rating-input__row">
          <span part="stars" class="cf-rating-input__stars" aria-hidden="true">
            {this.stars.map((star) => this.renderShownStar(star, rating ?? 0))}
          </span>
          <span part="text" class="cf-rating-input__text">
            {rating === null ? textIn(this.host, 'notRated') : this.textOf(rating)}
          </span>
        </div>
      </div>
    );
  }

  render() {
    const rating = ratingOf(this.value, this.stars.length);
    if (this.readonly) {
      return this.renderShown(rating);
    }
    return (
      <fieldset
        part="group"
        class={{ 'cf-rating-input': true, 'cf-rating-input--error': Boolean(this.error) }}
        disabled={this.disabled}
        aria-describedby={this.describedBy}
      >
        {this.renderLabel('legend')}
        <div class="cf-rating-input__body">
          {this.renderHint()}
          {this.renderError()}
          <div class="cf-rating-input__row">
            <span part="stars" class="cf-rating-input__stars">
              {this.stars.map((star) => this.renderStar(star, rating ?? 0))}
            </span>
            {rating ? (
              <span part="text" class="cf-rating-input__text" aria-hidden="true">
                {this.textOf(rating)}
              </span>
            ) : null}
            {rating && !this.required && !this.disabled ? (
              <button part="clear" class="cf-button cf-button--tertiary cf-button--sm" type="button" onClick={this.clear}>
                {textIn(this.host, 'clearRating')}
              </button>
            ) : null}
          </div>
        </div>
      </fieldset>
    );
  }
}
