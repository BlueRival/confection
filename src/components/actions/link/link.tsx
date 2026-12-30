// A link goes to another place. The link text is the content between the tags.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { ICON_JOINER, Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { sectionAt, watchOutline } from '../../../shared/section-outline/section-outline';
import { regionOf, skipTo } from '../../../shared/skip-link/skip-link';
import { NEW_TAB_ICON, NEW_TAB_REL, NEW_TAB_TARGET, NEW_TAB_TEXT } from '../../../shared/new-tab';
import { CfInteractive } from '../../../shared/interactive';

const VARIANTS = ['default', 'standalone', 'subtle', 'on-brand', 'skip'];

/**
 * A link goes to another place. The link text is the content between the tags. The tag sits inside a sentence like
 * a native link. An `external` link opens a new tab, shows the external-site icon, and names that in hidden text.
 * An `arrow` adds an arrow after the text; `arrow="start"` puts it before the text and points it back, for the link to the parent page. Without `href`, the native `a` is not a link, so set `href` on every link.
 *
 * A link to a `cf-section` of the page can say its number: `section-text="number"` writes "4.2" after the text of the link, and the number follows when
 * sections move.
 *
 * With `variant="skip"` it is the link that takes a keyboard user past the header and the menu. It is hidden until the Tab key reaches it. Place it first
 * in the page. Without `href` it goes to the `main` element, and without text it says "Skip to main content" in the language of the page. `cf-app-shell` and
 * the page layouts with a header bring this link themselves.
 *
 * @slot - The link text. It names the destination.
 * @part base - The native `a` element.
 * @part icon - The arrow or the external-site icon.
 * @part section-text - The number, the heading, or both, of the section the link goes to.
 * @part hidden-text - The visually hidden text "(opens in a new tab)".
 */
@Component({
  tag: 'cf-link',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../../shared/skip-link/skip-link.css',
    'link.css',
    'link.host.css',
  ],
  shadow: { delegatesFocus: true },
})
export class CfLink extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The address the link goes to. */
  @Prop() href = '';
  /** How the link looks: default, standalone, subtle, on-brand, or skip. */
  @Prop({ reflect: true }) variant: 'default' | 'standalone' | 'subtle' | 'on-brand' | 'skip' = 'default';
  /** Opens the address in a new tab, shows the external-site icon, and names that in hidden text. */
  @Prop({ reflect: true }) external = false;
  /** Adds an arrow: `end`, or the setting with no value, after the text and pointing on; `start` before the text and pointing back, for a link to the parent page. */
  @Prop({ reflect: true }) arrow?: 'start' | 'end' | '';
  /** What a link to a section of the page says about it, after its own text: the number, the heading, or both. `href` holds the id of the section. */
  @Prop({ reflect: true }) sectionText?: 'number' | 'heading' | 'both';

  @State() private aboutSection = '';
  private unwatch?: () => void;

  connectedCallback(): void {
    this.follow();
  }

  disconnectedCallback(): void {
    this.unwatch?.();
  }

  @Watch('sectionText')
  @Watch('href')
  follow(): void {
    this.unwatch?.();
    this.unwatch = this.sectionText === undefined ? undefined : watchOutline(this.readSection);
    this.readSection();
  }

  private readonly readSection = (): void => {
    const entry = this.sectionText === undefined ? undefined : sectionAt(this.host, this.href);
    const number = this.sectionText === 'heading' ? '' : entry?.label;
    const heading = this.sectionText === 'number' ? '' : entry?.heading;
    this.aboutSection = [number, heading].filter(Boolean).join(' ');
  };

  // The space before it is there only when the link has a text of its own.
  private sectionPart() {
    if (this.aboutSection === '') {
      return null;
    }
    const hasText = (this.host.textContent ?? '').trim() !== '';
    return <span part="section-text">{`${hasText ? ' ' : ''}${this.aboutSection}`}</span>;
  }

  // Where the arrow stands. A framework may set the setting to false, which arrives as the word.
  private get arrowSide(): 'start' | 'end' | null {
    if (this.arrow === undefined || this.arrow === null || String(this.arrow) === 'false') {
      return null;
    }
    return this.arrow === 'start' ? 'start' : 'end';
  }

  private leadingIcon() {
    return this.arrowSide === 'start' && !this.external ? [<Icon name="arrow-left" class="cf-link__icon cf-link__icon--start" />, ICON_JOINER] : null;
  }

  private trailingIcon() {
    if (this.external) {
      return [ICON_JOINER, <Icon name={NEW_TAB_ICON} class="cf-link__icon" />];
    }
    return this.arrowSide === 'end' ? [ICON_JOINER, <Icon name="arrow-right" class="cf-link__icon" />] : null;
  }

  private readonly skip = (event: MouseEvent): void => skipTo(event, regionOf(this.href));

  private skipLink() {
    return (
      <a part="base" class="cf-skip-link" href={this.href || '#main'} onClick={this.skip}>
        <slot>{textOf(this.host, 'skipToContent')}</slot>
      </a>
    );
  }

  render() {
    const variant = VARIANTS.includes(this.variant) ? this.variant : 'default';
    if (variant === 'skip') {
      return this.skipLink();
    }
    const classes = {
      'cf-link': true,
      'cf-link--standalone': variant === 'standalone',
      'cf-link--on-brand': variant === 'on-brand',
      'cf-link--subtle': variant === 'subtle',
      'cf-link--external': this.external,
    };
    return (
      <a
        part="base"
        class={classes}
        href={this.href || undefined}
        target={this.external ? NEW_TAB_TARGET : undefined}
        rel={this.external ? NEW_TAB_REL : undefined}
      >
        {this.leadingIcon()}
        <slot></slot>
        {this.sectionPart()}
        {this.trailingIcon()}
        {this.external ? (
          <span part="hidden-text" class="cf-visually-hidden-text">
            {NEW_TAB_TEXT}
          </span>
        ) : null}
      </a>
    );
  }
}
