// Implements components/breadcrumb/spec.md, spec version 0.2.0. Renders the css-elements breadcrumb inside its shadow root.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { BreadcrumbLevel } from './breadcrumb.types';
import { mutationObserver } from '../../../shared/observers';

/**
 * A breadcrumb is a trail of links from the home page to the current page. Each level is a `bx-breadcrumb-item`
 * between the tags. The last item has no `href`: it is the current page. A narrow container shows one link back to the
 * parent page instead of the trail.
 *
 * @slot - The levels of the trail, as `bx-breadcrumb-item` tags, in order.
 * @part base - The `nav` element, and the container that the narrow range responds to.
 * @part back - The link to the parent page, shown in a narrow container.
 * @part list - The ordered list of the trail, shown in the default range and wider.
 * @part item - One level of the trail.
 * @part link - The link to a parent level.
 * @part current - The last item, the current page.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-breadcrumb',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'breadcrumb.css', 'breadcrumb.host.css'],
  shadow: true,
})
export class BxBreadcrumb {
  @Element() host!: HTMLElement;

  /** The accessible name of the breadcrumb, read by a screen reader. */
  @Prop() label = 'Breadcrumb';
  /** Set this array of { text, href } instead of the child tags. The last entry has no href. */
  @Prop({ mutable: true }) trail: BreadcrumbLevel[] = [];

  private readonly changes = mutationObserver(() => forceUpdate(this.host));

  connectedCallback(): void {
    this.changes.observe(this.host, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['href'] });
  }

  disconnectedCallback(): void {
    this.changes.disconnect();
  }

  // The trail: the `trail` property when it is set, otherwise the child tags.
  private levels(): readonly BreadcrumbLevel[] {
    if (this.trail?.length) return this.trail;
    return [...this.host.children].filter((child) => child.localName === 'bx-breadcrumb-item')
      .map((child) => ({ text: (child.textContent ?? '').trim(), href: child.getAttribute('href') ?? '' }));
  }

  private renderLevel({ text, href }: BreadcrumbLevel) {
    return (
      <li part="item" class="bx-breadcrumb__item">
        {href
          ? <a part="link" class="bx-breadcrumb__link" href={href}>{text}</a>
          : <span part="current" class="bx-breadcrumb__current" aria-current="page">{text}</span>}
      </li>
    );
  }

  render() {
    const levels = this.levels();
    const parent = levels.length > 1 ? levels[levels.length - 2] : null;
    return (
      <nav part="base" class="bx-breadcrumb" aria-label={this.label || 'Breadcrumb'}>
        {parent ? <a part="back" class="bx-breadcrumb__back" href={parent.href || '#'}><Icon name="arrow-left" class="bx-breadcrumb__icon" />Back to {parent.text}</a> : null}
        <ol part="list" class="bx-breadcrumb__list">
          {levels.map((level) => this.renderLevel(level))}
        </ol>
      </nav>
    );
  }
}
