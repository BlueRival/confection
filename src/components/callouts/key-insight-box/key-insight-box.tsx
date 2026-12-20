// A key insight box states the main finding of a report or section as a large figure or a single sentence.
import { Component, Element, Prop, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';

/**
 * A key insight box states the main finding of a report or section as a large figure or a single sentence. The label,
 * figure, finding, and source are attributes. The supporting text is the content between the tags.
 *
 * @slot - The supporting text: 1 to 2 sentences.
 * @part base - The box surface.
 * @part label - The short label above the finding.
 * @part main - The region that holds the figure and the text.
 * @part figure - The large figure.
 * @part text - The region that holds the finding, the supporting text, and the source.
 * @part title - The finding, drawn as a heading.
 * @part body - The supporting text region.
 * @part source - The source line.
 */
@Component({
  tag: 'cf-key-insight-box',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'key-insight-box.css', 'key-insight-box.host.css'],
  shadow: true,
})
export class CfKeyInsightBox {
  @Element() host!: HTMLElement;

  /** Gives the box the stronger look. */
  @Prop({ reflect: true }) strong = false;
  /** The short label above the finding. */
  @Prop() label = '';
  /** The large figure. */
  @Prop() figure = '';
  /** The finding, drawn as a heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The source of the finding. */
  @Prop() source = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render() {
    const Heading = headingTag(this.headingLevel);
    return (
      <aside
        part="base"
        class={{ 'cf-key-insight-box': true, 'cf-key-insight-box--strong': this.strong }}
        aria-labelledby={this.heading ? 'title' : undefined}
      >
        {this.label ? (
          <p part="label" class="cf-key-insight-box__label">
            {this.label}
          </p>
        ) : null}
        <div part="main" class={{ 'cf-key-insight-box__main': true, 'cf-key-insight-box__main--with-figure': !!this.figure }}>
          {this.figure ? (
            <p part="figure" class="cf-key-insight-box__figure">
              {this.figure}
            </p>
          ) : null}
          <div part="text" class="cf-key-insight-box__text">
            {this.heading ? (
              <Heading part="title" id="title" class="cf-key-insight-box__title">
                {this.heading}
              </Heading>
            ) : null}
            {this.slots.has() ? (
              <div part="body" class="cf-key-insight-box__body">
                <slot></slot>
              </div>
            ) : null}
            {this.source ? (
              <p part="source" class="cf-key-insight-box__source">
                {this.source}
              </p>
            ) : null}
          </div>
        </div>
      </aside>
    );
  }
}
