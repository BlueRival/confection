// Implements components/tag/spec.md, spec version 0.2.0. Renders the css-elements tag inside its shadow root.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';

/**
 * A tag names the category of an item, such as a service or an owner, or its stage, such as a beta. The label, the variant, the palette color, and
 * the icon are attributes. A tag has no content between the tags. `clickable` makes the label a button, and `href`
 * makes it a link. `removable` adds a button that asks the page to remove the tag: the page takes the tag away and
 * moves the focus to the next tag.
 *
 * @fires click - Native click.
 * @fires cf-remove - When the user presses the remove button. `detail.label` is the label of the tag.
 * @part base - The outlined label.
 * @part control - The button or the link around the label, with `clickable` or `href`.
 * @part remove - The button that removes the tag, with `removable`.
 * @part icon - The leading icon, when `icon-name` is set.
 * @part label - The category name.
 */
@Component({
  tag: 'cf-tag',
  styleUrls: ['../../../shared/shadow-base.css', 'tag.css', '../../../generated/palette-shadow.css', 'tag.host.css'],
  shadow: true,
})
export class CfTag {
  @Element() host!: HTMLElement;

  /** The category name. */
  @Prop() label = '';
  /** The look of the tag: neutral or brand. */
  @Prop({ reflect: true }) variant: 'neutral' | 'brand' = 'neutral';
  /** Fills the tag with its color, so it stands out: for a stage such as Alpha or Beta. A tag with a palette color is filled already. */
  @Prop({ reflect: true }) solid = false;
  /** The name of a palette color, such as blue-20. */
  @Prop({ reflect: true }) color = '';
  /** The name of the icon before the label. */
  @Prop() iconName: IconName | '' = '';
  /** Makes the label a button. */
  @Prop({ reflect: true }) clickable = false;
  /** Makes the label a link to this address. */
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

  private renderContent(): VNode | VNode[] {
    const content = [
      this.iconName ? <Icon name={this.iconName} class="cf-tag__icon" /> : null,
      <span part="label" class="cf-tag__label">
        {this.label}
      </span>,
    ];
    if (this.href) {
      return (
        <a part="control" class="cf-tag__control" href={this.href}>
          {content}
        </a>
      );
    }
    if (this.clickable) {
      return (
        <button part="control" type="button" class="cf-tag__control">
          {content}
        </button>
      );
    }
    return content;
  }

  render() {
    const classes = {
      'cf-tag': true,
      'cf-tag--brand': this.variant === 'brand',
      'cf-tag--solid': this.solid,
      'cf-tag--action': this.clickable || Boolean(this.href),
      'cf-tag--removable': this.removable,
    };
    return (
      <span part="base" class={classes} data-color={this.color || undefined}>
        {this.renderContent()}
        {this.removable ? (
          <button
            part="remove"
            type="button"
            class="cf-tag__remove"
            aria-label={textOf(this.host, 'removeItem', { name: this.label })}
            onClick={this.remove}
          >
            <Icon name="close" class="cf-tag__remove-icon" />
          </button>
        ) : null}
      </span>
    );
  }
}
