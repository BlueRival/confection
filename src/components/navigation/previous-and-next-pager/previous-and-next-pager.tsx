// Implements components/previous-and-next-pager/spec.md, spec version 0.2.0. Renders the css-elements pager inside its
// shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';

const ICONS = 'bx-previous-and-next-pager__icon';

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
  tag: 'bx-previous-and-next-pager',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'previous-and-next-pager.css', 'previous-and-next-pager.host.css'],
  shadow: true,
})
export class BxPreviousAndNextPager {
  @Element() host!: HTMLElement;

  /** The title of the previous page. With no title the previous link is not drawn. */
  @Prop() previous = '';
  /** The title of the next page. With no title the next link is not drawn. */
  @Prop() next = '';
  /** The address of the link to the previous page. */
  @Prop() previousHref = '#';
  /** The address of the link to the next page. */
  @Prop() nextHref = '#';
  /** The accessible name of the pager. */
  @Prop() label = 'Previous and next pages';

  private renderPrevious() {
    if (!this.previous) return null;
    return (
      <a part="link previous" class="bx-previous-and-next-pager__link bx-previous-and-next-pager__link--previous" href={this.previousHref || '#'} rel="prev">
        <span part="direction" class="bx-previous-and-next-pager__direction"><Icon name="arrow-left" class={ICONS} />Previous</span>
        <span part="title" class="bx-previous-and-next-pager__title">{this.previous}</span>
      </a>
    );
  }

  private renderNext() {
    if (!this.next) return null;
    return (
      <a part="link next" class="bx-previous-and-next-pager__link bx-previous-and-next-pager__link--next" href={this.nextHref || '#'} rel="next">
        <span part="direction" class="bx-previous-and-next-pager__direction">Next<Icon name="arrow-right" class={ICONS} /></span>
        <span part="title" class="bx-previous-and-next-pager__title">{this.next}</span>
      </a>
    );
  }

  render() {
    return (
      <nav part="base" class="bx-previous-and-next-pager" aria-label={this.label}>
        {this.renderPrevious()}
        {this.renderNext()}
      </nav>
    );
  }
}
