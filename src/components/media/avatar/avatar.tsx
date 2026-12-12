// Implements components/avatar/spec.md, spec version 0.2.0. Renders the css-elements avatar inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { initialsOf } from './avatar.helpers';
import type { Size } from '../../../shared/setting-types';

/**
 * An avatar is a circle that stands for a person or an account. It shows the initials taken from `name`, or a person
 * icon with `neutral`. A named avatar is an image with the name as its label. Set `decorative` when the name is
 * written beside the avatar, so assistive technology reads the name once.
 *
 * The palette color is `color`. The circle gets `data-color`, and the palette stylesheet maps it to the colors.
 *
 * @part base - The circle.
 * @part initials - The initials.
 * @part icon - The person icon of the `neutral` avatar.
 */
@Component({
  tag: 'bx-avatar',
  styleUrls: ['../../../shared/shadow-base.css', 'avatar.css', '../../../generated/palette-shadow.css', 'avatar.host.css'],
  shadow: true,
})
export class BxAvatar {
  @Element() host!: HTMLElement;

  /** The name of the person or the account. The initials come from it. */
  @Prop() name = '';
  /** The size of the circle: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The name of a palette color, such as blue-20. */
  @Prop({ reflect: true }) color = '';
  /** Shows a person icon in place of initials. */
  @Prop({ reflect: true }) neutral = false;
  /** Hides the avatar from assistive technology, for a name that is written beside it. */
  @Prop({ reflect: true }) decorative = false;

  render() {
    const named = !this.decorative && Boolean(this.name);
    const classes = { 'bx-avatar': true, [`bx-avatar--${this.size}`]: this.size === 'sm' || this.size === 'lg', 'bx-avatar--neutral': this.neutral };
    return (
      <span part="base" class={classes} data-color={this.color && !this.neutral ? this.color : undefined}
        role={named ? 'img' : undefined} aria-label={named ? this.name : undefined} aria-hidden={named ? undefined : 'true'}>
        {this.neutral ? <Icon name="person" class="bx-avatar__icon" /> : <span part="initials" class="bx-avatar__initials">{initialsOf(this.name)}</span>}
      </span>
    );
  }
}
