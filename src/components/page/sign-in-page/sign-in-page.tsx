// Implements layouts/sign-in-page/spec.md, spec version 0.2.0. Renders the css-elements sign-in page inside its shadow root.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import type { SignInHelpLink } from './sign-in-page.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { help: [] as SignInHelpLink[] };

/**
 * The sign-in page sends the user to the identity provider. It is a whole page: the card with the sign-in button sits
 * in the center of the brand canvas. The title, the label of the button, and the state of the button are attributes.
 * The intro is the content between the tags. A note about shared computers goes in the `note` slot, and a callout that
 * gives the reason the user is here (a session that ended, a failed sign-in) goes in the `notice` slot. The links below
 * the button are the `help` property: [{ label, href }]. The page does not draw the frame itself. Put a banner, the app
 * header, and the app footer in the `banner`, `header`, and `footer` slots. The title is the `h1` of the
 * page unless `heading-level` says otherwise.
 *
 * @slot - The intro: who can sign in and why.
 * @slot notice - A callout above the title: `cf-callout` for a session that ended, `cf-error-callout` for an error.
 * @slot note - A short note under the intro, such as the advice for a shared computer.
 * @slot banner - A banner along the top edge.
 * @slot header - The app header, a `cf-app-header` with no navigation, search, or actions. The skip link is drawn when
 * it has content.
 * @slot footer - The app footer, a `cf-app-footer`.
 * @fires cf-sign-in - The user selected the sign-in button. The page that holds this tag sets `redirecting` while the
 * browser goes to the identity provider.
 * @part base - The page.
 * @part skip-link - The link that moves focus to the main region.
 * @part main - The main landmark with the brand canvas.
 * @part card - The card.
 * @part heading-group - The region that holds the art, the title, the intro, and the note.
 * @part art - The circle that holds the lock icon.
 * @part title - The heading element.
 * @part intro - The intro.
 * @part note - The note.
 * @part button - The sign-in button.
 * @part status - The visually hidden status text that is announced while the page redirects.
 * @part help - The list of help links.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-sign-in-page',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/skip-link/skip-link.css',
    'sign-in-page.css',
    'sign-in-page.host.css',
  ],
  shadow: true,
})
export class CfSignInPage {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The text of the button that signs in. Without it, the text `signIn` of the language of the page: "Sign in" in English. */
  @Prop() buttonLabel?: string;
  /** Shows that the reader is being sent to the sign-in service. */
  @Prop({ reflect: true }) redirecting = false;
  /** The message for screen readers while the reader is being sent on. Without it, the text `goingToSignIn` of the language of the page: "Taking you to the sign-in service" in English. */
  @Prop() redirectingText?: string;
  /** The text of the link that skips to the main content. Without it, the text `skipToContent` of the language of the page: "Skip to main content" in English. */
  @Prop() skipLabel?: string;
  /** The help links under the button, each with a label and an address. */
  @Prop({ mutable: true }) help: SignInHelpLink[] = [];
  /** The user selected the sign-in button. The page that holds this tag sets `redirecting` while the browser goes to the identity provider. */
  @Event({ eventName: 'cf-sign-in', bubbles: true, composed: true, cancelable: false }) cfSignIn!: EventEmitter<void>;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfSignInPage>(this, DEFAULTS);
  }

  private readonly signIn = (): void => {
    this.cfSignIn.emit();
  };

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

  private headingGroup(): VNode {
    const Title = headingTag(this.headingLevel, 1);
    return (
      <div part="heading-group" class="cf-sign-in-page__heading-group">
        <span part="art" class="cf-sign-in-page__art" aria-hidden="true">
          <Icon name="lock" class="cf-sign-in-page__icon" />
        </span>
        <Title part="title" class="cf-sign-in-page__title">
          {this.heading}
        </Title>
        {this.slots.has() ? (
          <p part="intro" class="cf-sign-in-page__intro">
            <slot></slot>
          </p>
        ) : null}
        {this.slots.has('note') ? (
          <p part="note" class="cf-sign-in-page__note">
            <slot name="note"></slot>
          </p>
        ) : null}
      </div>
    );
  }

  private helpLinks(): VNode {
    return (
      <ul part="help" class="cf-sign-in-page__help">
        {this.help.map(({ label, href }) => (
          <li>
            <cf-link href={href}>{label}</cf-link>
          </li>
        ))}
      </ul>
    );
  }

  render() {
    return (
      <div part="base" class="cf-sign-in-page">
        {this.slots.has('header') ? (
          <a part="skip-link" class="cf-skip-link" href="#main-content" onClick={this.skip}>
            {this.skipLabel ?? textOf(this.host, 'skipToContent')}
          </a>
        ) : null}
        <slot name="banner"></slot>
        <slot name="header"></slot>
        <main part="main" class="cf-sign-in-page__main" id="main-content" tabindex={-1}>
          <div part="card" class="cf-sign-in-page__card">
            <slot name="notice"></slot>
            {this.headingGroup()}
            <cf-button
              part="button"
              fullWidth
              loading={this.redirecting}
              iconEnd={this.redirecting ? undefined : 'arrow-right'}
              onClick={this.signIn}
            >
              {this.buttonLabel ?? textOf(this.host, 'signIn')}
            </cf-button>
            <p part="status" class="cf-visually-hidden-text" role="status">
              {this.redirecting ? (this.redirectingText ?? textOf(this.host, 'goingToSignIn')) : ''}
            </p>
            {this.help.length ? this.helpLinks() : null}
          </div>
        </main>
        <slot name="footer"></slot>
      </div>
    );
  }
}
