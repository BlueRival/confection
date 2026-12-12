// Implements components/tag/spec.md, spec version 0.2.0. Renders the css-elements tag inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';

/**
 * A tag names the category of an item, such as a service or an owner. The label, the variant, the palette color, and
 * the icon are attributes. A tag is read-only and has no content between the tags.
 *
 * @part base - The outlined label.
 * @part icon - The leading icon, when `icon-name` is set.
 * @part label - The category name.
 */
@Component({
  tag: 'bx-tag',
  styleUrls: ['../../../shared/shadow-base.css', 'tag.css', '../../../generated/palette-shadow.css', 'tag.host.css'],
  shadow: true,
})
export class BxTag {
  @Element() host!: HTMLElement;

  /** The category name. */
  @Prop() label = '';
  /** The look of the tag: neutral or brand. */
  @Prop({ reflect: true }) variant: 'neutral' | 'brand' = 'neutral';
  /** The name of a palette color, such as blue-20. */
  @Prop({ reflect: true }) color = '';
  /** The name of the icon before the label. */
  @Prop() iconName: IconName | '' = '';

  render() {
    return (
      <span part="base" class={{ 'bx-tag': true, 'bx-tag--brand': this.variant === 'brand' }} data-color={this.color || undefined}>
        {this.iconName ? <Icon name={this.iconName} class="bx-tag__icon" /> : null}
        <span part="label" class="bx-tag__label">{this.label}</span>
      </span>
    );
  }
}
