// Implements components/breadcrumb/spec.md, spec version 0.2.0. Renders the css-elements breadcrumb inside its shadow root.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { BreadcrumbLevel } from './breadcrumb.types';
import { mutationObserver } from '../../../shared/observers';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

/**
 * A breadcrumb is a trail of links from the home page to the current page. Each level is a `cf-breadcrumb-item`
 * between the tags. The last item has no `href`: it is the current page. A narrow container shows one link back to the
 * parent page instead of the trail.
 *
 * @slot - The levels of the trail, as `cf-breadcrumb-item` tags, in order.
 * @part base - The `nav` element, and the container that the narrow range responds to.
 * @part back - The link to the parent page, shown in a narrow container.
 * @part list - The ordered list of the trail, shown in the default range and wider.
 * @part item - One level of the trail.
 * @part link - The link to a parent level.
 * @part current - The last item, the current page.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-breadcrumb',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'breadcrumb.css', 'breadcrumb.host.css'],
  shadow: true,
})
export class CfBreadcrumb extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The accessible name of the breadcrumb, read by a screen reader. Without it, the text `breadcrumb` of the language of the page: "Breadcrumb" in English. */
  @Prop() label?: string;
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
    if (this.trail?.length) {
      return this.trail;
    }
    return [...this.host.children]
      .filter((child) => child.localName === 'cf-breadcrumb-item')
      .map((child) => ({ text: (child.textContent ?? '').trim(), href: child.getAttribute('href') ?? '' }));
  }

  private renderLevel({ text, href }: BreadcrumbLevel) {
    return (
      <li part="item" class="cf-breadcrumb__item">
        {href ? (
          <a part="link" class="cf-breadcrumb__link" href={href}>
            {text}
          </a>
        ) : (
          <span part="current" class="cf-breadcrumb__current" aria-current="page">
            {text}
          </span>
        )}
      </li>
    );
  }

  render() {
    const levels = this.levels();
    const parent = levels.length > 1 ? levels[levels.length - 2] : null;
    return (
      <nav part="base" class="cf-breadcrumb" aria-label={this.label || textOf(this.host, 'breadcrumb')}>
        {parent ? (
          <a part="back" class="cf-breadcrumb__back" href={parent.href || '#'}>
            <Icon name="arrow-left" class="cf-breadcrumb__icon" />
            {textOf(this.host, 'backTo', { page: parent.text })}
          </a>
        ) : null}
        <ol part="list" class="cf-breadcrumb__list">
          {levels.map((level) => this.renderLevel(level))}
        </ol>
      </nav>
    );
  }
}
