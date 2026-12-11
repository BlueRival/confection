// Implements components/official-banner/spec.md, spec version 0.2.0. Renders the css-elements official banner inside
// its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { values } from '../../../generated/values';
import { spaced } from '../../../shared/words';

/**
 * A strip at the top of a page that tells a visitor the site is a real official website. A disclosure explains
 * how to tell: official sites use the site domain, and secure sites use HTTPS. This helps a
 * visitor avoid a fake sign-in page.
 *
 * @fires toggle - When the explanation opens or closes. The event bubbles and is composed.
 * @part banner - The section that holds the whole banner.
 * @part summary - The native summary that opens the explanation.
 * @part content - The explanation.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-official-banner',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'official-banner.css', 'official-banner.host.css'],
  shadow: true,
})
export class BxOfficialBanner {
  @Element() host!: HTMLElement;

  /** Whether the explanation is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  private readonly handleToggle = (event: Event): void => {
    const open = (event.target as HTMLDetailsElement).open;
    if (open === this.open) return;
    this.open = open;
    this.host.dispatchEvent(new CustomEvent('toggle', { bubbles: true, composed: true, detail: { open } }));
  };

  private renderDomainItem() {
    return (
      <div class="bx-official-banner__item">
        <Icon name="globe" class="bx-official-banner__icon" />
        <div class="bx-official-banner__body">
          <p class="bx-official-banner__heading">{spaced('Official', values.brand.name, 'sites use the', values.brand.site, 'domain')}</p>
          <p class="bx-official-banner__text">Check the address bar before you sign in. The address must end in{' '}
            <span class="bx-official-banner__domain">{values.brand.site}</span>.</p>
        </div>
      </div>
    );
  }

  private renderHttpsItem() {
    return (
      <div class="bx-official-banner__item">
        <Icon name="lock" class="bx-official-banner__icon" />
        <div class="bx-official-banner__body">
          <p class="bx-official-banner__heading">{spaced('Secure', values.brand.name, 'sites use HTTPS')}</p>
          <p class="bx-official-banner__text">Look for the lock icon or{' '}
            <span class="bx-official-banner__domain">https://</span> in the address bar.</p>
        </div>
      </div>
    );
  }

  render() {
    // A brand without official sites has no banner: the element draws nothing.
    if (!values.brand.officialSite) return null;
    return (
      <section part="banner" class="bx-official-banner" aria-label={spaced('Official', values.brand.formalName, 'website')}>
        <div class="bx-official-banner__inner">
          <details class="bx-official-banner__details" open={this.open} onToggle={this.handleToggle}>
            <summary part="summary" class="bx-official-banner__summary">
              <span class="bx-official-banner__label">{spaced('An official', values.brand.officialWebsite)}</span>
              <span class="bx-official-banner__toggle">Here's how you know</span>
            </summary>
            <div part="content" class="bx-official-banner__content">
              {this.renderDomainItem()}
              {this.renderHttpsItem()}
            </div>
          </details>
        </div>
      </section>
    );
  }
}
