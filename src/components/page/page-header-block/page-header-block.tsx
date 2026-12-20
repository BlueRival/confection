import { textOf } from '../../../shared/language/language';
// Implements components/page-header-block/spec.md, spec version 0.2.0. Renders the css-elements page header block, with its brand band and page margins, inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { SlotWatcher } from '../../../shared/slots';
import { values } from '../../../generated/values';
import type { HeaderLink } from './page-header-block.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { links: [] as HeaderLink[] };

/**
 * A page header block starts a read-only page: the thin brand band, then a bar with the site name, the
 * account name, and optional navigation links. The names are attributes. The links are the `links` property, an
 * array of `{ label, href }`, or the `a` elements between the tags. The `current` attribute names the link for the
 * current page. The navigation is not drawn when there are no links.
 *
 * @slot - Navigation links, as `a` elements, for a consumer that does not set `links`.
 * @part base - The header element.
 * @part band - The thin brand band at the top edge.
 * @part bar - The full-width bar on the brand background.
 * @part layout - The row that holds the identity and the navigation.
 * @part identity - The group of the site name and the account name.
 * @part site - The site name.
 * @part account - The account name.
 * @part nav - The navigation element.
 * @part links - The list of links, or the region that holds the slotted links.
 * @part link - One link of the `links` property.
 */
@Component({
  tag: 'cf-page-header-block',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../brand-identity/brand-band/brand-band.css',
    '../../layout-primitives/container/container.css',
    'page-header-block.css',
    'page-header-block.host.css',
  ],
  shadow: true,
})
export class CfPageHeaderBlock {
  @Element() host!: HTMLElement;

  /** The site name. */
  @Prop() site = '';
  /** The account name. */
  @Prop() account = '';
  /** The label of the link for the current page. */
  @Prop() current = '';
  /** The links to show, as a list. */
  @Prop({ mutable: true }) links: HeaderLink[] = [];

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfPageHeaderBlock>(this, DEFAULTS);
  }

  private renderLinks() {
    if (this.links.length) {
      return (
        <ul part="links" class="cf-page-header-block__links">
          {this.links.map((link) => (
            <li>
              <a part="link" class="cf-page-header-block__link" href={link.href} aria-current={link.label === this.current ? 'page' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      );
    }
    return (
      <div part="links" class="cf-page-header-block__links">
        <slot></slot>
      </div>
    );
  }

  render() {
    return (
      <header part="base" class="cf-page-header-block">
        {values.band.count > 0 ? <div part="band" class="cf-brand-band cf-brand-band--thin" aria-hidden="true"></div> : null}
        <div part="bar" class="cf-page-header-block__bar">
          <div class="cf-container">
            <div part="layout" class="cf-page-header-block__layout">
              <div part="identity" class="cf-page-header-block__identity">
                <p part="site" class="cf-page-header-block__site">
                  {this.site}
                </p>
                <p part="account" class="cf-page-header-block__account">
                  {this.account}
                </p>
              </div>
              {this.links.length || this.slots.has() ? (
                <nav part="nav" class="cf-page-header-block__nav" aria-label={textOf(this.host, 'site')}>
                  {this.renderLinks()}
                </nav>
              ) : null}
            </div>
          </div>
        </div>
      </header>
    );
  }
}
