// Plain text shows text whose spaces and line breaks matter, such as a log, an address, or a table made of characters.
import { Component, Element, Prop, State, forceUpdate, h } from '@stencil/core';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { dedent } from '../../../shared/plain-text';
import { scrollBox } from '../../../shared/scroll-watch';

/**
 * Plain text keeps the spaces and line breaks of the text between its tags, in the plain font of the brand, where every character is equally wide. It takes
 * away the indent that the page gives the text. A line that does not fit scrolls sideways, and a keyboard user can reach the text to scroll it. With `wrap`,
 * a long line goes on in the next one instead.
 *
 * @slot - The text. The element draws it, so markup between the tags is not shown.
 * @part base - The box around the text. It scrolls.
 */
@Component({
  tag: 'cf-plain-text',
  styleUrls: ['../../../shared/shadow-base.css', 'plain-text.css', 'plain-text.host.css'],
  shadow: true,
})
export class CfPlainText {
  @Element() host!: HTMLElement;

  /** Breaks a line that does not fit, in place of scrolling it. */
  @Prop({ reflect: true }) wrap = false;
  /** Draws a border around the text. */
  @Prop({ reflect: true }) bordered = false;
  /** The name of the text for a screen reader, such as "Log of the last build". Give one to text that can scroll. */
  @Prop() label = '';

  @State() scrolls = false;

  private base: HTMLElement | undefined;
  private readonly text = mutationObserver(() => forceUpdate(this.host));
  private readonly size = resizeObserver(() => this.measure());

  connectedCallback(): void {
    this.text.observe(this.host, { childList: true, characterData: true, subtree: true });
    this.size.observe(this.host);
  }

  disconnectedCallback(): void {
    this.text.disconnect();
    this.size.disconnect();
  }

  componentDidRender(): void {
    this.measure();
  }

  // Text that fits is no stop of the Tab key.
  private measure(): void {
    this.scrolls = this.base !== undefined && this.base.scrollWidth > this.base.clientWidth;
  }

  render() {
    return (
      <div
        part="base"
        class={{ 'cf-plain-text': true, 'cf-plain-text--wrap': this.wrap, 'cf-plain-text--bordered': this.bordered }}
        {...scrollBox(this.label ? 'region' : undefined, this.label, this.scrolls)}
        ref={(one) => {
          this.base = one;
        }}
      >
        <pre class="cf-plain-text__text">{dedent(this.host.textContent ?? '')}</pre>
      </div>
    );
  }
}
