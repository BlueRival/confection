// Implements components/back-link/spec.md, spec version 0.2.0. Renders the css-elements back link inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';

/**
 * A back link returns to the parent page. The text is "Back to" and the `parent` attribute, so the link names where
 * it goes.
 *
 * @part base - The link.
 * @part icon - The arrow before the text.
 * @part text - The text, "Back to" and the name of the parent page.
 */
@Component({
  tag: 'cf-back-link',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'back-link.css', 'back-link.host.css'],
  shadow: true,
})
export class CfBackLink {
  @Element() host!: HTMLElement;

  /** The name of the parent page. The link text is "Back to" and this name. */
  @Prop() parent = '';
  /** The address the link opens. */
  @Prop() href = '#';

  render() {
    return (
      <a part="base" class="cf-back-link" href={this.href || '#'}>
        <Icon name="arrow-left" class="cf-back-link__icon" />
        <span part="text" class="cf-back-link__text">
          {this.parent ? textOf(this.host, 'backTo', { page: this.parent }) : textOf(this.host, 'back')}
        </span>
      </a>
    );
  }
}
