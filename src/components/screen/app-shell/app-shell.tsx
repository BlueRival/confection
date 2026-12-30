// Implements layouts/app-shell/spec.md, spec version 0.2.0. Renders the css-elements app shell inside its shadow root.
import { Component, Element, Prop, Watch, h } from '@stencil/core';
import { resizeObserver } from '../../../shared/observers';
import { SlotWatcher } from '../../../shared/slots';
import { skipTo } from '../../../shared/skip-link/skip-link';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

/**
 * The app shell is the frame of an application screen: the skip link, a banner, the header region, the side
 * navigation, the main region, a supporting pane, and the footer region. Each region is a named slot. The header and the
 * footer hold what the application puts there, normally a `header` and a `footer` element with a band and a container. The content
 * between the tags is the main region, normally the title of the screen and then its content. A region with nothing in it is not drawn.
 * The header stays at the top of the window while the page moves, unless `header` is `static`.
 * The shell draws the skip link and sends focus to the main region when it is used.
 *
 * @slot - The main region: the title of the screen and its content. Each child is spaced as one block.
 * @slot banner - A banner along the top edge. It scrolls away with the page.
 * @slot header - The header of the application, such as a band with the name, the navigation and the actions. It sticks to the top from the default range.
 * @slot nav - The side navigation, a `cf-side-navigation`. Leave it empty for a screen without navigation.
 * @slot pane - A supporting pane after the main region, such as help or related links.
 * @slot footer - The footer of the application, such as a band with links and a legal line.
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
    '../../../shared/skip-link/skip-link.css',
    'app-shell.host.css',
  ],
  shadow: true,
})
export class CfAppShell extends CfInteractive {
  @Element() host!: HTMLElement;

  /** How much space a row takes. */
  @Prop({ reflect: true }) density: 'default' | 'compact' = 'default';
  /** Whether the header stays at the top of the window while the page moves (`fixed`), or moves with the page (`static`). */
  @Prop({ reflect: true }) header: 'fixed' | 'static' = 'fixed';
  /** The text of the link that skips to the main content. Without it, the text `skipToContent` of the language of the page: "Skip to main content" in English. */
  @Prop() skipLabel?: string;
  /** The accessible name of the supporting pane. Without it, the text `supportingInformation` of the language of the page: "Supporting information" in English. */
  @Prop() paneLabel?: string;

  private readonly slots = new SlotWatcher(() => this.host);
  private headerBox: HTMLElement | undefined;
  private readonly headerSize = resizeObserver(() => this.measureHeader());

  connectedCallback(): void {
    this.slots.connect();
    if (this.headerBox) {
      this.headerSize.observe(this.headerBox);
    }
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.headerSize.disconnect();
  }

  componentDidLoad(): void {
    if (this.headerBox) {
      this.headerSize.observe(this.headerBox);
    }
  }

  // The header stays at the top of the window, so the navigation and the main region keep below it.
  // A static header moves away with the page, so nothing keeps room for it.
  @Watch('header')
  measureHeader(): void {
    const size = this.header === 'static' ? 0 : (this.headerBox?.offsetHeight ?? 0);
    this.headerBox?.parentElement?.style.setProperty('--_header-size', `${size}px`);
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

  private readonly skip = (event: MouseEvent): void => skipTo(event, this.host.shadowRoot?.querySelector('main'));

  render() {
    const hasNav = this.slots.has('nav');
    const classes = { 'cf-app-shell': true, 'cf-app-shell--no-nav': !hasNav, 'cf-app-shell--header-static': this.header === 'static' };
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
            this.headerBox = one;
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
