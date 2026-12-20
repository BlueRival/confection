// Implements layouts/confirmation-page/spec.md, spec version 0.2.0. Renders the css-elements confirmation page inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import type { ConfirmationLink } from './confirmation-page.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { links: [] as ConfirmationLink[] };

/**
 * A confirmation page tells the user that a task is done, gives the reference number, and says what happens next. The
 * title, the reference, and the email address are attributes. The steps that follow are the content between the tags,
 * normally a `cf-ordered-list`. The links onward are the `links` property: [{ label, href }]. The title is the `h1` of
 * the page unless `heading-level` says otherwise. The page is a whole page: it draws its own `main` landmark and a skip
 * link, and the frame is the content of the `banner`, `header`, and `footer` slots. A region with no content is not
 * drawn.
 *
 * @slot - What happens next: an ordered list of 2 to 5 steps.
 * @slot banner - A banner along the top edge.
 * @slot header - The app header, a `cf-app-header`.
 * @slot footer - The app footer, a `cf-app-footer`.
 * @part skip-link - The link that moves focus to the main region. It is drawn when the page has a banner or a header.
 * @part banner - The region of the banner.
 * @part header - The region of the header.
 * @part base - The main landmark.
 * @part column - The column that holds the panel, the receipt, the next steps, and the links.
 * @part panel - The success panel.
 * @part icon - The success icon.
 * @part title - The heading element.
 * @part reference - The line that holds the reference label and the number.
 * @part reference-number - The reference number.
 * @part receipt - The line that says where the confirmation email went.
 * @part next - The region of the next steps.
 * @part next-title - The heading of the next steps.
 * @part links - The list of links onward.
 * @part link - One link onward.
 * @part footer - The region of the footer.
 */
@Component({
  tag: 'cf-confirmation-page',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'confirmation-page.css',
    '../../text-styles/section-heading/section-heading.css',
    '../../actions/skip-link/skip-link.css',
    'confirmation-page.host.css',
  ],
  shadow: true,
})
export class CfConfirmationPage {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** A reference the reader can quote, such as a request number. */
  @Prop() reference = '';
  /** The word before the reference number. Without it, the text `request` of the language of the page: "Request" in English. */
  @Prop() referenceLabel?: string;
  /** The address the confirmation was sent to. Without it the line is left out. */
  @Prop() email = '';
  /** The heading above the next steps. Without it, the text `whatHappensNext` of the language of the page: "What happens next" in English. */
  @Prop() nextHeading?: string;
  /** The links onward: [{ label, href }]. */
  @Prop({ mutable: true }) links: ConfirmationLink[] = [];

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfConfirmationPage>(this, DEFAULTS);
  }

  // The skip link names a region inside the shadow root, which a fragment link cannot reach, so it moves focus itself.
  private readonly skip = (event: MouseEvent): void => {
    event.preventDefault();
    const main = this.host.shadowRoot?.querySelector('main');
    if (!main) {
      return;
    }
    main.focus();
    main.scrollIntoView({ block: 'start' });
  };

  private panel(): VNode {
    const Title = headingTag(this.headingLevel, 1);
    return (
      <div part="panel" class="cf-confirmation-page__panel">
        <Icon name="success" class="cf-confirmation-page__icon" />
        <Title part="title" class="cf-confirmation-page__title">
          {this.heading}
        </Title>
        {this.reference ? (
          <p part="reference" class="cf-confirmation-page__reference">
            {this.referenceLabel ?? textOf(this.host, 'request')}{' '}
            <span part="reference-number" class="cf-confirmation-page__reference-number">
              {this.reference}
            </span>
          </p>
        ) : null}
      </div>
    );
  }

  private next(): VNode {
    const NextTitle = headingTag(Math.min(6, (Number(this.headingLevel) || 1) + 1), 2);
    return (
      <section part="next" class="cf-confirmation-page__next" aria-labelledby="next-title">
        <NextTitle part="next-title" class="cf-section-heading" id="next-title">
          {this.nextHeading ?? textOf(this.host, 'whatHappensNext')}
        </NextTitle>
        <slot></slot>
      </section>
    );
  }

  private linkList(): VNode {
    return (
      <ul part="links" class="cf-confirmation-page__links">
        {this.links.map(({ label, href }) => (
          <li part="link">
            <cf-link variant="standalone" href={href}>
              {label}
            </cf-link>
          </li>
        ))}
      </ul>
    );
  }

  render() {
    const hasBanner = this.slots.has('banner');
    const hasHeader = this.slots.has('header');
    return [
      hasBanner || hasHeader ? (
        <a part="skip-link" class="cf-skip-link" href="#main-content" onClick={this.skip}>
          {textOf(this.host, 'skipToContent')}
        </a>
      ) : null,
      hasBanner ? (
        <div part="banner">
          <slot name="banner"></slot>
        </div>
      ) : null,
      hasHeader ? (
        <div part="header">
          <slot name="header"></slot>
        </div>
      ) : null,
      <main part="base" class="cf-confirmation-page" id="main-content" tabindex={-1}>
        <div class="cf-confirmation-page__body">
          <div part="column" class="cf-confirmation-page__column">
            {this.panel()}
            {this.email ? (
              <p part="receipt" class="cf-confirmation-page__receipt">
                {textOf(this.host, 'sentConfirmationTo', { email: this.email })}
              </p>
            ) : null}
            {this.slots.has() ? this.next() : null}
            {this.links.length ? this.linkList() : null}
          </div>
        </div>
      </main>,
      this.slots.has('footer') ? (
        <div part="footer">
          <slot name="footer"></slot>
        </div>
      ) : null,
    ];
  }
}
