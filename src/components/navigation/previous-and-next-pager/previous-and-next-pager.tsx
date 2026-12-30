// Implements components/previous-and-next-pager/spec.md, spec version 0.2.0. Renders the css-elements pager inside its
// shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

const ICONS = 'cf-previous-and-next-pager__icon';

/**
 * A previous and next pager moves along a sequence of pages. The titles of the target pages are attributes. A side
 * with no title is not drawn.
 *
 * @part base - The `nav` element, and the container that the narrow range responds to.
 * @part link - A link to the previous or the next page.
 * @part previous - The previous link. It also has the part `link`.
 * @part next - The next link. It also has the part `link`.
 * @part direction - The word "Previous" or "Next" with its arrow.
 * @part title - The title of the target page.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-previous-and-next-pager',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'previous-and-next-pager.css',
    'previous-and-next-pager.host.css',
  ],
  shadow: true,
})
export class CfPreviousAndNextPager extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The title of the previous page. With no title the previous link is not drawn. */
  @Prop() previous = '';
  /** The title of the next page. With no title the next link is not drawn. */
  @Prop() next = '';
  /** The address of the link to the previous page. */
  @Prop() previousHref = '#';
  /** The address of the link to the next page. */
  @Prop() nextHref = '#';
  /** The accessible name of the pager. Without it, the text `previousAndNext` of the language of the page: "Previous and next pages" in English. */
  @Prop() label?: string;

  private renderPrevious() {
    if (!this.previous) {
      return null;
    }
    return (
      <a
        part="link previous"
        class="cf-previous-and-next-pager__link cf-previous-and-next-pager__link--previous"
        href={this.previousHref || '#'}
        rel="prev"
      >
        <span part="direction" class="cf-previous-and-next-pager__direction">
          <Icon name="arrow-left" class={ICONS} />
          {textOf(this.host, 'previous')}
        </span>
        <span part="title" class="cf-previous-and-next-pager__title">
          {this.previous}
        </span>
      </a>
    );
  }

  private renderNext() {
    if (!this.next) {
      return null;
    }
    return (
      <a part="link next" class="cf-previous-and-next-pager__link cf-previous-and-next-pager__link--next" href={this.nextHref || '#'} rel="next">
        <span part="direction" class="cf-previous-and-next-pager__direction">
          {textOf(this.host, 'next')}
          <Icon name="arrow-right" class={ICONS} />
        </span>
        <span part="title" class="cf-previous-and-next-pager__title">
          {this.next}
        </span>
      </a>
    );
  }

  render() {
    return (
      <nav part="base" class="cf-previous-and-next-pager" aria-label={this.label ?? textOf(this.host, 'previousAndNext')}>
        {this.renderPrevious()}
        {this.renderNext()}
      </nav>
    );
  }
}
