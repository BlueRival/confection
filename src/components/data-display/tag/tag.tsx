// A word or a count in a small filled shape: a category, a stage, a state, a change, or how many.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { changeWord } from '../../../shared/language/change-words';
import { numberFormat } from '../../../shared/language/numbers';
import { readerOf, textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';
import type { TagMark, TagTone } from '../../../shared/setting-types';

const TONES: readonly TagTone[] = ['neutral', 'brand', 'success', 'warning', 'error', 'info'];
const MARKS: readonly TagMark[] = ['none', 'tone', 'increase', 'decrease', 'unchanged'];
const CHANGES = { increase: 'increase', decrease: 'decrease', unchanged: 'none' } as const;

/**
 * A tag is a word or a count in a small filled shape. It names a category such as "Records team", a stage such as "Beta", or a state such as "Approved";
 * it counts, such as 47 beside "Findings"; and it says how a figure changed, such as "12.4%" with a triangle that points up.
 *
 * `tone` sets the color by its meaning, and `color` takes a color of the palette. `mark` puts a shape before the word: the shape of the tone for a
 * state, or the direction of a change. `clickable` makes the tag a button, and `href` makes it a link. `removable` adds a button that asks the page to
 * remove the tag: the page takes it away and moves the focus to the next one.
 *
 * @part base - The filled shape.
 * @part control - The button or the link around the label, with `clickable` or `href`.
 * @part remove - The button that removes the tag, with `removable`.
 * @part icon - The leading icon, when `icon-name` is set.
 * @part mark - The shape before the word, with `mark`.
 * @part label - The word or the count.
 * @part hidden-text - What only a screen reader gets: the direction of a change, or the whole count and what it counts.
 */
@Component({
  tag: 'cf-tag',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'tag.css',
    '../../../generated/palette-shadow.css',
    'tag.host.css',
  ],
  shadow: true,
})
export class CfTag extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The word, when it shows no count. */
  @Prop() label = '';
  /** The number to show. It takes the place of the word. */
  @Prop() count?: number;
  /** The highest number it shows. A higher count is shown as this number and a plus sign. */
  @Prop() max = 99;
  /** What the number counts, such as "open findings". A screen reader says it, and it is not shown. */
  @Prop() counts = '';
  /** The meaning, which sets the color: neutral, brand, success, warning, error, or info. */
  @Prop({ reflect: true }) tone: TagTone = 'neutral';
  /** The shape before the word: none, tone (a shape of its own for each tone, for a state), increase, decrease, or unchanged (for a change). */
  @Prop({ reflect: true }) mark: TagMark = 'none';
  /** Fills the tag with the strong color of its tone, for the one that matters most. */
  @Prop({ reflect: true }) solid = false;
  /** The size: medium or small. */
  @Prop({ reflect: true }) size: 'medium' | 'small' = 'medium';
  /** The name of a palette color, such as blue-20, in place of the color of the tone. */
  @Prop({ reflect: true }) color = '';
  /** The name of the icon before the label. */
  @Prop() iconName: IconName | '' = '';
  /** Makes the tag a button. */
  @Prop({ reflect: true }) clickable = false;
  /** Makes the tag a link to this address. */
  @Prop() href?: string;
  /** Shows a button at the end that asks the page to remove the tag. */
  @Prop({ reflect: true }) removable = false;

  /** When the user presses the remove button. `detail.label` is the label of the tag. */
  @Event({ eventName: 'cf-remove', bubbles: true, composed: true, cancelable: false }) cfRemove!: EventEmitter<{ label: string }>;

  // The click of the remove button stays inside: a listener for the click of the tag hears the label only.
  private readonly remove = (event: MouseEvent): void => {
    event.stopPropagation();
    this.cfRemove.emit({ label: this.label });
  };

  private get hasCount(): boolean {
    return typeof this.count === 'number' && !Number.isNaN(this.count);
  }

  private renderHidden(text: string): VNode {
    return (
      <span part="hidden-text" class="cf-visually-hidden-text">
        {text}
      </span>
    );
  }

  // A count that is cut, or that says what it counts, is drawn for the eye, and a screen reader gets the whole of it.
  private renderCount(count: number): VNode[] {
    const numbers = numberFormat(readerOf(this.host));
    const isCut = count > this.max;
    const shown = isCut ? `${numbers.format(this.max)}+` : numbers.format(count);
    const isSpoken = isCut || Boolean(this.counts);
    return [
      <span part="label" class="cf-tag__label" aria-hidden={isSpoken ? 'true' : undefined}>
        {shown}
      </span>,
      ...(isSpoken ? [this.renderHidden(`${numbers.format(count)} ${this.counts}`.trim())] : []),
    ];
  }

  private renderMark(): VNode | null {
    return this.mark !== 'none' && MARKS.includes(this.mark) ? <span part="mark" class="cf-tag__mark" aria-hidden="true"></span> : null;
  }

  private renderContent(): (VNode | null)[] {
    const change = this.mark === 'none' || this.mark === 'tone' ? undefined : CHANGES[this.mark];
    return [
      this.iconName ? <Icon name={this.iconName} class="cf-tag__icon" /> : null,
      this.renderMark(),
      change ? this.renderHidden(changeWord(this.host, change)) : null,
      ...(this.hasCount && this.count !== undefined
        ? this.renderCount(this.count)
        : [
            <span part="label" class="cf-tag__label">
              {this.label}
            </span>,
          ]),
    ];
  }

  private renderControl(): VNode | (VNode | null)[] {
    if (this.href) {
      return (
        <a part="control" class="cf-tag__control" href={this.href}>
          {this.renderContent()}
        </a>
      );
    }
    if (this.clickable) {
      return (
        <button part="control" type="button" class="cf-tag__control">
          {this.renderContent()}
        </button>
      );
    }
    return this.renderContent();
  }

  private renderRemove(): VNode {
    return (
      <button
        part="remove"
        type="button"
        class="cf-tag__remove"
        aria-label={textOf(this.host, 'removeItem', { name: this.label })}
        onClick={this.remove}
      >
        <Icon name="close" class="cf-tag__remove-icon" />
      </button>
    );
  }

  render() {
    const tone = TONES.includes(this.tone) ? this.tone : 'neutral';
    const classes = {
      'cf-tag': true,
      [`cf-tag--${tone}`]: tone !== 'neutral',
      [`cf-tag--${this.mark}`]: this.mark !== 'none' && this.mark !== 'tone' && MARKS.includes(this.mark),
      'cf-tag--solid': this.solid,
      'cf-tag--sm': this.size === 'small',
      'cf-tag--count': this.hasCount,
      'cf-tag--action': this.clickable || Boolean(this.href),
      'cf-tag--removable': this.removable,
    };
    return (
      <span part="base" class={classes} data-color={this.color || undefined}>
        {this.renderControl()}
        {this.removable ? this.renderRemove() : null}
      </span>
    );
  }
}
