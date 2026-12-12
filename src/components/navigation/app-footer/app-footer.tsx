// Implements components/app-footer/spec.md, spec version 0.1.0. Renders the css-elements app footer, brand band, and
// site identifier inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { SlotWatcher } from '../../../shared/slots';
import { values } from '../../../generated/values';
import { spaced } from '../../../shared/words';
import type { FooterLink, FooterSection } from './app-footer.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  sections: [] as FooterSection[],
  metaLinks: [
    { label: 'Accessibility', href: '/accessibility' },
    { label: 'Privacy', href: '/privacy' },
    { label: values.brand.footerLink, href: '/terms' },
    { label: 'Contact', href: '/contact' },
  ] as FooterLink[],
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
  tag: 'bx-app-footer',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../brand-identity/brand-band/brand-band.css',
    '../../layout-primitives/container/container.css', '../../brand-identity/site-identifier/site-identifier.css',
    'app-footer.css', 'app-footer.host.css',
  ],
  shadow: true,
})
export class BxAppFooter {
  @Element() host!: HTMLElement;

  /** The columns of links, each with a heading. */
  @Prop({ mutable: true }) sections: FooterSection[] = [];
  /** The standard links in the identifier row, each with an address and a label. */
  @Prop({ mutable: true }) metaLinks: FooterLink[] = structuredClone(DEFAULTS.metaLinks);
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
    applyDefaults<BxAppFooter>(this, DEFAULTS);
  }

  private renderSections() {
    if (!this.sections.length) return null;
    return (
      <div part="sections" class="bx-app-footer__sections">
        <div class="bx-app-footer__inner">
          <ul class="bx-app-footer__grid">
            {this.sections.map((section, index) => (
              <li class="bx-app-footer__section">
                <h2 class="bx-app-footer__heading" id={`section-${index}`}>{section.heading}</h2>
                <ul class="bx-app-footer__list" aria-labelledby={`section-${index}`}>
                  {section.links.map((link) => <li><a class="bx-app-footer__link" href={link.href}>{link.label}</a></li>)}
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
      <div part="identifier" class="bx-app-footer__identifier">
        <section class="bx-site-identifier" aria-label="Site identifier">
          <div class="bx-container">
            <div class="bx-site-identifier__inner">
              <div class="bx-site-identifier__identity">
                {this.slots.has('logo') ? <slot name="logo" {...{ class: 'bx-app-footer__logo' }}></slot> : null}
                <p class="bx-site-identifier__account">{this.accountName}</p>
              </div>
              <ul class="bx-site-identifier__links">
                {this.metaLinks.map((link) => <li><a class="bx-site-identifier__link" href={link.href}>{link.label}</a></li>)}
              </ul>
              {values.brand.officialSite ? <p class="bx-site-identifier__statement">{spaced('An official', values.brand.officialWebsite)}</p> : null}
            </div>
          </div>
        </section>
      </div>
    );
  }

  render() {
    const classes = {
      'bx-app-footer': true,
      'bx-app-footer--default': this.variant !== 'light',
      'bx-app-footer--light': this.variant === 'light',
    };
    return (
      <footer part="footer" class={classes}>
        {this.hideBrandBand ? null : <div part="band" class="bx-brand-band" aria-hidden="true"></div>}
        {this.renderSections()}
        {this.renderIdentifier()}
        {this.copyright ? (
          <div part="legal" class="bx-app-footer__legal">
            <div class="bx-app-footer__inner"><p>{this.copyright}</p></div>
          </div>
        ) : null}
      </footer>
    );
  }
}
