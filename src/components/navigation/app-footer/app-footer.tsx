import { textOf } from '../../../shared/language/language';
// Implements components/app-footer/spec.md, spec version 0.1.0. Renders the css-elements app footer, brand band, and
// site identifier inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { SlotWatcher } from '../../../shared/slots';
import { identifierLinks, officialStatement } from '../../../shared/identifier-links';
import type { FooterLink, FooterSection } from './app-footer.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  sections: [] as FooterSection[],
};

/**
 * The bottom of an application: the brand band, columns of links, the site identifier with the standard
 * links, and a copyright line.
 *
 * @slot logo - An img with the logo, supplied by the consumer and used as supplied. Use the mark on a light surface and the lockup on a dark one.
 * @part footer - The native footer element.
 * @part sections - The area that holds the link columns.
 * @part identifier - The site identifier.
 * @part legal - The row with the copyright line.
 * @part band - The brand band.
 */
@Component({
  tag: 'cf-app-footer',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../brand-identity/brand-band/brand-band.css',
    '../../layout-primitives/container/container.css',
    '../../brand-identity/site-identifier/site-identifier.css',
    'app-footer.css',
    'app-footer.host.css',
  ],
  shadow: true,
})
export class CfAppFooter {
  @Element() host!: HTMLElement;

  /** The columns of links, each with a heading. */
  @Prop({ mutable: true }) sections: FooterSection[] = [];
  /** The standard links in the identifier row, each with an address and a label. Without it, the links to accessibility, privacy, terms and contact, in the language of the page. */
  @Prop() metaLinks?: FooterLink[];
  /** The name of the account. */
  @Prop() accountName = '';
  /** The copyright line. */
  @Prop() copyright = '';
  /** The look of the footer: default or light. */
  @Prop({ reflect: true }) variant: 'default' | 'light' = 'default';
  /** Hides the brand band. */
  @Prop({ reflect: true }) hideBrandBand = false;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfAppFooter>(this, DEFAULTS);
  }

  private renderSections() {
    if (!this.sections.length) {
      return null;
    }
    return (
      <div part="sections" class="cf-app-footer__sections">
        <div class="cf-app-footer__inner">
          <ul class="cf-app-footer__grid">
            {this.sections.map((section, index) => (
              <li class="cf-app-footer__section">
                <h2 class="cf-app-footer__heading" id={`section-${index}`}>
                  {section.heading}
                </h2>
                <ul class="cf-app-footer__list" aria-labelledby={`section-${index}`}>
                  {section.links.map((link) => (
                    <li>
                      <a class="cf-app-footer__link" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  private renderIdentifier() {
    return (
      <div part="identifier" class="cf-app-footer__identifier">
        <section class="cf-site-identifier" aria-label={textOf(this.host, 'siteIdentifier')}>
          <div class="cf-container">
            <div class="cf-site-identifier__inner">
              <div class="cf-site-identifier__identity">
                {this.slots.has('logo') ? <slot name="logo" {...{ class: 'cf-app-footer__logo' }}></slot> : null}
                <p class="cf-site-identifier__account">{this.accountName}</p>
              </div>
              <ul class="cf-site-identifier__links">
                {(this.metaLinks ?? identifierLinks(this.host, '/terms')).map((link) => (
                  <li>
                    <a class="cf-site-identifier__link" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              {officialStatement(this.host) ? <p class="cf-site-identifier__statement">{officialStatement(this.host)}</p> : null}
            </div>
          </div>
        </section>
      </div>
    );
  }

  render() {
    const classes = {
      'cf-app-footer': true,
      'cf-app-footer--default': this.variant !== 'light',
      'cf-app-footer--light': this.variant === 'light',
    };
    return (
      <footer part="footer" class={classes}>
        {this.hideBrandBand ? null : <div part="band" class="cf-brand-band" aria-hidden="true"></div>}
        {this.renderSections()}
        {this.renderIdentifier()}
        {this.copyright ? (
          <div part="legal" class="cf-app-footer__legal">
            <div class="cf-app-footer__inner">
              <p>{this.copyright}</p>
            </div>
          </div>
        ) : null}
      </footer>
    );
  }
}
