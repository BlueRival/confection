// Implements components/page-footer-block/spec.md, spec version 0.2.0. Renders the css-elements page footer block, with the site identifier and the page margins, inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';
import { values } from '../../../generated/values';
import { identifierLinks, officialStatement } from '../../../shared/identifier-links';
import type { FooterGroup } from './page-footer-block.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { groups: [] as FooterGroup[] };

// The standard links of the site identifier when the consumer does not put one in the `identifier` slot.
const slug = (text: string): string =>
  `/${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;

/**
 * A page footer block ends a read-only page: columns of links on a subtle surface, the site identifier, and a
 * legal line. The columns are the `groups` property, an array of `{ heading, links: [{ label, href }] }`, and each
 * group is a navigation named by its heading. The account name feeds the standard site identifier. A consumer that
 * needs a different identifier puts one in the `identifier` slot. The legal line is the `legal` attribute, or rich
 * content in the `legal` slot. It is not drawn when both are empty.
 *
 * @slot identifier - An identifier that replaces the standard one.
 * @slot legal - The legal line as rich content, such as a copyright with a link.
 * @part base - The footer element.
 * @part links - The area on the subtle surface that holds the columns.
 * @part columns - The grid of columns.
 * @part column - One group: a navigation with a heading and a list of links.
 * @part heading - The group name.
 * @part list - The list of links of a group.
 * @part link - One link.
 * @part identifier - The standard site identifier.
 * @part legal - The legal line.
 */
@Component({
  tag: 'cf-page-footer-block',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../layout-primitives/container/container.css',
    'page-footer-block.css',
    'page-footer-block.host.css',
  ],
  shadow: true,
})
export class CfPageFooterBlock {
  @Element() host!: HTMLElement;

  /** The account name. It feeds the standard site identifier. */
  @Prop() account = '';
  /** The legal line, as text. */
  @Prop() legal = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The columns of links, each with a heading. */
  @Prop({ mutable: true }) groups: FooterGroup[] = [];

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfPageFooterBlock>(this, DEFAULTS);
  }

  private renderGroup(group: FooterGroup) {
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <nav part="column" class="cf-page-footer-block__column" aria-label={group.heading}>
        <Heading part="heading" class="cf-page-footer-block__heading">
          {group.heading}
        </Heading>
        <ul part="list" class="cf-page-footer-block__list">
          {(group.links ?? []).map((link) => (
            <li>
              <a part="link" class="cf-page-footer-block__link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  private renderColumns() {
    if (!this.groups.length) {
      return null;
    }
    return (
      <div part="links" class="cf-page-footer-block__links">
        <div class="cf-container">
          <div part="columns" class="cf-page-footer-block__columns">
            {this.groups.map((group) => this.renderGroup(group))}
          </div>
        </div>
      </div>
    );
  }

  render() {
    const statement = officialStatement(this.host);
    return (
      <footer part="base" class="cf-page-footer-block">
        {this.renderColumns()}
        <slot name="identifier">
          <cf-site-identifier
            part="identifier"
            account={this.account}
            statement={statement}
            links={identifierLinks(this.host, slug(values.brand.footerLink))}
          ></cf-site-identifier>
        </slot>
        {this.legal || this.slots.has('legal') ? (
          <div part="legal" class="cf-page-footer-block__legal">
            <div class="cf-container">
              <slot name="legal">{this.legal}</slot>
            </div>
          </div>
        ) : null}
      </footer>
    );
  }
}
