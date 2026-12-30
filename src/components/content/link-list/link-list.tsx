// Implements components/link-list/spec.md, spec version 0.3.0. Renders the css-elements link list inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { NEW_TAB_ICON, NEW_TAB_REL, NEW_TAB_TARGET, NEW_TAB_TEXT } from '../../../shared/new-tab';
import { ChildItems, itemText } from '../../../shared/slots';
import type { LinkListLink } from './link-list.types';
import { CfInteractive } from '../../../shared/interactive';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { links: [] as LinkListLink[] };

interface DrawnLink {
  readonly text: string | VNode;
  readonly href: string;
  readonly description: string;
  readonly external: boolean;
}

/**
 * A link list shows several links to related pages under a heading. Each link is a `cf-link-list-item` between the
 * tags, with the address as `href`, the link text as its content, and an optional `description`. A list of links with
 * plain text can also be set with the `links` property. The list is a `nav` element named by its heading. A link with `external` opens a new tab,
 * shows the external-site icon in place of the arrow, and names that in hidden text, as the link does.
 *
 * @slot - The links: `cf-link-list-item` elements.
 * @part base - The `nav` element.
 * @part title - The heading, at `heading-level`.
 * @part list - The list of links, a `ul` element.
 * @part item - One list item, an `li` element.
 * @part link - The link.
 * @part description - The line under a link that says what is behind it.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-link-list',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'link-list.css', 'link-list.host.css'],
  shadow: true,
})
export class CfLinkList extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** Draws the item with less space. */
  @Prop({ reflect: true }) compact = false;
  /** The links to show, as a list. Plain text links, drawn before the links between the tags. */
  @Prop({ mutable: true }) links: LinkListLink[] = [];

  private readonly items = new ChildItems(() => this.host, 'cf-link-list-item', 'link');

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfLinkList>(this, DEFAULTS);
  }

  private drawnLinks(): DrawnLink[] {
    return [
      ...this.links.map(({ text, href, description, external = false }) => ({ text, href, description: description ?? '', external })),
      ...this.items.elements.map((item, i) => ({
        text: <slot name={this.items.slotName(i)}></slot>,
        href: itemText(item, 'href'),
        description: itemText(item, 'description'),
        external: Reflect.get(item, 'external') ?? item.hasAttribute('external'),
      })),
    ];
  }

  private renderLink({ text, href, description, external }: DrawnLink): VNode {
    return (
      <li part="item" class="cf-link-list__item">
        <a
          part="link"
          class="cf-link-list__link"
          href={href || '#'}
          target={external ? NEW_TAB_TARGET : undefined}
          rel={external ? NEW_TAB_REL : undefined}
        >
          <span>{text}</span>
          <Icon name={external ? NEW_TAB_ICON : 'arrow-right'} class="cf-link-list__icon" />
          {external ? <span class="cf-visually-hidden-text">{NEW_TAB_TEXT}</span> : null}
        </a>
        {description ? (
          <p part="description" class="cf-link-list__description">
            {description}
          </p>
        ) : null}
      </li>
    );
  }

  render() {
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <nav part="base" class={{ 'cf-link-list': true, 'cf-link-list--compact': this.compact }} aria-labelledby={this.heading ? 'title' : undefined}>
        {this.heading ? (
          <Heading part="title" class="cf-link-list__title" id="title">
            {this.heading}
          </Heading>
        ) : null}
        <ul part="list" class="cf-link-list__list">
          {this.drawnLinks().map((link) => this.renderLink(link))}
        </ul>
      </nav>
    );
  }
}
