// Implements layouts/app-shell/spec.md, spec version 0.2.0. Renders the css-elements app shell inside its shadow root.
import { Component, Element, Prop, Watch, h } from '@stencil/core';
import { resizeObserver } from '../../../shared/observers';
import { SlotWatcher } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';

/**
 * The app shell is the frame of an application screen: the skip link, a banner, the app header, the side
 * navigation, the main region, a supporting pane, and the footer. Each region is a named slot that holds one tag
 * (`cf-app-header`, `cf-side-navigation`, `cf-app-footer`, and for the banner the tag of a banner). The content between the tags is the
 * main region, normally a `cf-page-header` and then the content of the screen. A region with nothing in it is not drawn.
 * The shell draws the skip link and sends focus to the main region when it is used.
 *
 * @slot - The main region: a `cf-page-header` and the content of the screen. Each child is spaced as one block.
 * @slot banner - A banner along the top edge. It scrolls away with the page.
 * @slot header - The app header, a `cf-app-header`. It sticks to the top from the default range.
 * @slot nav - The side navigation, a `cf-side-navigation`. Leave it empty for a screen without navigation.
 * @slot pane - A supporting pane after the main region, such as help or related links.
 * @slot footer - The app footer, a `cf-app-footer`.
 * @part base - The frame.
 * @part skip-link - The link that moves focus to the main region.
 * @part banner - The region of the banner.
 * @part header - The region of the header.
 * @part body - The area between the header and the footer.
 * @part nav - The region of the side navigation.
 * @part work - The area that holds the main region and the pane.
 * @part main - The main landmark.
 * @part pane - The supporting pane, a complementary landmark.
 * @part footer - The region of the footer.
 */
@Component({
  tag: 'cf-app-shell',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/slotted-container.css',
    '../../../shared/visually-hidden-text.css',
    'app-shell.css',
    '../../actions/skip-link/skip-link.css',
    'app-shell.host.css',
  ],
  shadow: true,
})
export class CfAppShell {
  @Element() host!: HTMLElement;

  /** How much space a row takes. */
  @Prop({ reflect: true }) density: 'default' | 'compact' = 'default';
  /** The text of the link that skips to the main content. Without it, the text `skipToContent` of the language of the page: "Skip to main content" in English. */
  @Prop() skipLabel?: string;
  /** The accessible name of the supporting pane. Without it, the text `supportingInformation` of the language of the page: "Supporting information" in English. */
  @Prop() paneLabel?: string;

  private readonly slots = new SlotWatcher(() => this.host);
  private header: HTMLElement | undefined;
  private readonly headerSize = resizeObserver(() => this.measureHeader());

  connectedCallback(): void {
    this.slots.connect();
    if (this.header) {
      this.headerSize.observe(this.header);
    }
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.headerSize.disconnect();
  }

  componentDidLoad(): void {
    if (this.header) {
      this.headerSize.observe(this.header);
    }
  }

  // The header stays at the top of the window, so the navigation and the main region keep below it.
  private measureHeader(): void {
    this.header?.parentElement?.style.setProperty('--_header-size', `${this.header.offsetHeight}px`);
  }

  componentWillLoad(): void {
    this.applyDensity();
  }

  // The density is read by the base styles on the element that holds `data-density`, so the host carries it.
  @Watch('density')
  applyDensity(): void {
    if (this.density === 'compact') {
      this.host.setAttribute('data-density', 'compact');
    } else {
      this.host.removeAttribute('data-density');
    }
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

  render() {
    const hasNav = this.slots.has('nav');
    const classes = { 'cf-app-shell': true, 'cf-app-shell--no-nav': !hasNav };
    return (
      <div part="base" class={classes}>
        <a part="skip-link" class="cf-skip-link" href="#main-content" onClick={this.skip}>
          {this.skipLabel ?? textOf(this.host, 'skipToContent')}
        </a>
        {this.slots.has('banner') ? (
          <div part="banner" class="cf-app-shell__banner">
            <slot name="banner"></slot>
          </div>
        ) : null}
        <div
          part="header"
          class="cf-app-shell__header"
          ref={(one) => {
            this.header = one;
          }}
        >
          <slot name="header"></slot>
        </div>
        <div part="body" class="cf-app-shell__body">
          {hasNav ? (
            <div part="nav" class="cf-app-shell__nav">
              <slot name="nav"></slot>
            </div>
          ) : null}
          <div part="work" class="cf-app-shell__work">
            <main part="main" class="cf-app-shell__main" id="main-content" tabindex={-1}>
              <div class="cf-app-shell__content cf-slotted-container">
                <slot></slot>
              </div>
            </main>
            {this.slots.has('pane') ? (
              <aside
                part="pane"
                class="cf-app-shell__pane cf-slotted-container"
                aria-label={this.paneLabel ?? textOf(this.host, 'supportingInformation')}
              >
                <slot name="pane"></slot>
              </aside>
            ) : null}
          </div>
        </div>
        <div part="footer" class="cf-app-shell__footer">
          <slot name="footer"></slot>
        </div>
      </div>
    );
  }
}
