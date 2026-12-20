// A restricted access notice tells users that content has legal limits on who may see or use it, and what the user must do.
import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import { textAround, textOf } from '../../../shared/language/language';

const VARIANTS = ['page', 'section', 'export', 'document', 'marker'];

/**
 * A restricted access notice tells users that content has legal limits on who may see or use it, and what the user
 * must do. The `variant` attribute sets the form: `page`, `section`, `export`, `document`, or `marker`. The short
 * texts are attributes. The content between the tags is an extra region below the notice, such as the
 * acknowledgment form of an export.
 *
 * @slot - Extra content below the notice, such as the acknowledgment form of an export.
 * @part base - The notice.
 * @part icon - The lock icon.
 * @part content - The region that holds the label, the statement, the source, and the contact.
 * @part label - The short name of the restriction.
 * @part statement - Who may use the content and what they must not do.
 * @part source - The line that holds the policy link.
 * @part contact - The line that says how to ask for access and who answers questions.
 * @part extra - The region that holds the default slot.
 * @part marker - The lock and the word "Restricted" of the `marker` variant.
 */
@Component({
  tag: 'cf-restricted-access-notice',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/link/link.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    'restricted-access-notice.css',
    'restricted-access-notice.host.css',
  ],
  shadow: true,
})
export class CfRestrictedAccessNotice {
  @Element() host!: HTMLElement;

  /** The form of the notice: page, section, export, document, or marker. */
  @Prop({ reflect: true }) variant: 'page' | 'section' | 'export' | 'document' | 'marker' = 'page';
  /** The short name of the restriction. */
  @Prop() label = '';
  /** Who may use the content and what they must not do. */
  @Prop() statement = '';
  /** The text of the link to the policy or training. Without it no source line is shown. */
  @Prop() sourceText = '';
  /** The address of the policy or training link. */
  @Prop() sourceHref = '';
  /** Who answers questions about access. */
  @Prop() contact = '';
  /** Adds the line that says how to ask for access. */
  @Prop({ reflect: true }) request = false;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private renderDocument() {
    return (
      <p part="base" class="cf-restricted-access-notice cf-restricted-access-notice--document">
        <span class="cf-restricted-access-notice__document-label">{this.label}</span>
        {this.statement}
      </p>
    );
  }

  private renderMarker() {
    return (
      <span part="marker" class="cf-restricted-access-notice__marker">
        <Icon name="lock" class="cf-restricted-access-notice__marker-icon" />
        {textOf(this.host, 'restricted')}
      </span>
    );
  }

  private renderSource() {
    return (
      <p part="source" class="cf-restricted-access-notice__source">
        {this.sourceHref ? (
          <a class="cf-link" href={this.sourceHref}>
            {this.sourceText}
          </a>
        ) : (
          this.sourceText
        )}
      </p>
    );
  }

  private renderContact() {
    return (
      <p part="contact" class="cf-restricted-access-notice__contact">
        {this.request ? (
          <Fragment>
            {textAround(this.host, 'toAskForAccess', {
              link: (
                <a class="cf-link" href="#access">
                  {textOf(this.host, 'readWhoCanGetAccess')}
                </a>
              ),
            })}{' '}
          </Fragment>
        ) : null}
        {this.contact ? textOf(this.host, 'questionsTo', { contact: this.contact }) : null}
      </p>
    );
  }

  private renderNotice(variant: string) {
    return (
      <section part="base" class={`cf-restricted-access-notice cf-restricted-access-notice--${variant}`} aria-labelledby="label">
        <Icon name="lock" class="cf-restricted-access-notice__icon" />
        <div part="content" class="cf-restricted-access-notice__content">
          <p part="label" class="cf-eyebrow-label cf-restricted-access-notice__label" id="label">
            {this.label}
          </p>
          <p part="statement" class="cf-restricted-access-notice__statement">
            {this.statement}
          </p>
          {this.sourceText ? this.renderSource() : null}
          {this.request || this.contact ? this.renderContact() : null}
          {this.slots.has() ? (
            <div part="extra" class="cf-restricted-access-notice__acknowledge">
              <slot></slot>
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  render() {
    const variant = VARIANTS.includes(this.variant) ? this.variant : 'page';
    if (variant === 'document') {
      return this.renderDocument();
    }
    if (variant === 'marker') {
      return this.renderMarker();
    }
    return this.renderNotice(variant === 'export' ? 'section' : variant);
  }
}
