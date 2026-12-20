// Implements components/avatar/spec.md, spec version 0.2.0. Renders the css-elements avatar inside its shadow root.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { initialsOf } from './avatar.helpers';
import type { Size } from '../../../shared/setting-types';

/**
 * An avatar is a circle that stands for a person or an account. It shows the photo at `src`, the initials taken from
 * `name`, or a person icon with `neutral`. A photo that does not load gives way to the initials or the icon. A named avatar is an image with the name as its label. Set `decorative` when the name is
 * written beside the avatar, so assistive technology reads the name once.
 *
 * The palette color is `color`. The circle gets `data-color`, and the palette stylesheet maps it to the colors.
 *
 * @part base - The circle.
 * @part image - The photo.
 * @part initials - The initials.
 * @part icon - The person icon of the `neutral` avatar.
 */
@Component({
  tag: 'cf-avatar',
  styleUrls: ['../../../shared/shadow-base.css', 'avatar.css', '../../../generated/palette-shadow.css', 'avatar.host.css'],
  shadow: true,
})
export class CfAvatar {
  @Element() host!: HTMLElement;

  /** The name of the person or the account. The initials come from it. */
  @Prop() name = '';
  /** The address of a photo of the person. It is shown in place of the initials and the icon. */
  @Prop() src = '';
  /** The size of the circle: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The name of a palette color, such as blue-20. */
  @Prop({ reflect: true }) color = '';
  /** Shows a person icon in place of initials. */
  @Prop({ reflect: true }) neutral = false;
  /** Hides the avatar from assistive technology, for a name that is written beside it. */
  @Prop({ reflect: true }) decorative = false;

  /** Whether the photo could not be loaded. */
  @State() failed = false;

  @Watch('src')
  startAgain(): void {
    this.failed = false;
  }

  private showsPhoto(): boolean {
    return Boolean(this.src) && !this.failed;
  }

  private renderContent() {
    if (this.showsPhoto()) {
      return (
        <img
          part="image"
          class="cf-avatar__image"
          src={this.src}
          alt=""
          onError={() => {
            this.failed = true;
          }}
        />
      );
    }
    if (this.neutral) {
      return <Icon name="person" class="cf-avatar__icon" />;
    }
    return (
      <span part="initials" class="cf-avatar__initials">
        {initialsOf(this.name)}
      </span>
    );
  }

  render() {
    const named = !this.decorative && Boolean(this.name);
    const quiet = this.neutral || this.showsPhoto();
    const classes = { 'cf-avatar': true, [`cf-avatar--${this.size}`]: this.size === 'sm' || this.size === 'lg', 'cf-avatar--neutral': quiet };
    return (
      <span
        part="base"
        class={classes}
        data-color={this.color && !quiet ? this.color : undefined}
        role={named ? 'img' : undefined}
        aria-label={named ? this.name : undefined}
        aria-hidden={named ? undefined : 'true'}
      >
        {this.renderContent()}
      </span>
    );
  }
}
