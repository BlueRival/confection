import { textOf } from '../../../shared/language/language';
// Implements components/site-identifier/spec.md, spec version 0.2.0. Renders the css-elements site identifier inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { SlotWatcher } from '../../../shared/slots';
import { applyDefaults } from '../../../shared/defaults';
import type { IdentifierLink } from './site-identifier.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { links: [] as IdentifierLink[] };

/**
 * The site identifier closes a public page with the name of the account, the standard links, and the
 * statement that the site is official. The account name, the product name, and the statement are attributes. The links are
 * the `links` property, an array of `{ label, href }`. The logo is an `img` that the consumer puts in the `logo`
 * slot and uses as supplied.
 *
 * @slot logo - An `img` with the logo, supplied by the consumer and used as supplied.
 * @part base - The site identifier block.
 * @part inner - The column that holds the identity, the links, and the statement.
 * @part identity - The row that holds the logo, the account name, and the product.
 * @part account - The account name.
 * @part product - The parent or product name, when `product` is set.
 * @part links - The list of links.
 * @part link - One link.
 * @part statement - The official-site statement, when `statement` is set.
 */
@Component({
  tag: 'cf-site-identifier',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../layout-primitives/container/container.css',
    'site-identifier.css',
    'site-identifier.host.css',
  ],
  shadow: true,
})
export class CfSiteIdentifier {
  @Element() host!: HTMLElement;

  /** The name of the account. */
  @Prop() account = '';
  /** The name of the parent or product. */
  @Prop() product = '';
  /** The statement that the site is official. */
  @Prop() statement = '';
  /** The name that a screen reader says for the block. Left out, it is "Site identifier" in the language of the page. */
  @Prop() label?: string;
  /** The links to show, as a list. */
  @Prop({ mutable: true }) links: IdentifierLink[] = [];

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfSiteIdentifier>(this, DEFAULTS);
  }

  private renderLinks() {
    if (!this.links.length) {
      return null;
    }
    return (
      <ul part="links" class="cf-site-identifier__links">
        {this.links.map((link) => (
          <li>
            <a part="link" class="cf-site-identifier__link" href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  render() {
    return (
      <section part="base" class="cf-site-identifier" aria-label={this.label ?? textOf(this.host, 'siteIdentifier')}>
        <div class="cf-container">
          <div part="inner" class="cf-site-identifier__inner">
            <div part="identity" class="cf-site-identifier__identity">
              {this.slots.has('logo') ? <slot name="logo"></slot> : null}
              <p part="account" class="cf-site-identifier__account">
                {this.account}
              </p>
              {this.product ? (
                <p part="product" class="cf-site-identifier__product">
                  {this.product}
                </p>
              ) : null}
            </div>
            {this.renderLinks()}
            {this.statement ? (
              <p part="statement" class="cf-site-identifier__statement">
                {this.statement}
              </p>
            ) : null}
          </div>
        </div>
      </section>
    );
  }
}
