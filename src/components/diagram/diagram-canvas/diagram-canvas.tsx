// A canvas for a diagram of nodes, groups and connectors. It places the nodes itself, from the connectors between them.
import { Component, Element, Prop, State, h } from '@stencil/core';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { arrange } from './arrange';

/**
 * A diagram canvas is the area of a diagram: a network, a system, a process, an organization. Put the nodes, the groups and the connectors in it, in the order in
 * which they are read. The canvas places them by itself: a node that a connector leads to comes after the node that the connector comes from.
 *
 * It scrolls sideways where the diagram is wider than the page. To place one thing yourself, give it the CSS property `grid-area`.
 *
 * @slot - The nodes, the groups and the connectors.
 * @part base - The area that scrolls.
 * @part drawing - The grid that the nodes lie in.
 */
@Component({
  tag: 'cf-diagram-canvas',
  styleUrls: ['../../../shared/shadow-base.css', 'diagram-canvas.css', 'diagram-canvas.host.css'],
  shadow: true,
})
export class CfDiagramCanvas {
  @Element() host!: HTMLElement;

  /** What the diagram shows, in one sentence. A screen reader says it before the content. */
  @Prop() label = '';
  /** Which way the diagram runs: across the page, or down it, such as for an organization. */
  @Prop({ reflect: true }) direction: 'across' | 'down' = 'across';
  /** Where a node lies that several others follow: in the middle of them, or level with the first of them, which keeps the main path of a process straight. */
  @Prop({ reflect: true }) align: 'center' | 'start' = 'center';
  /** Makes each group a lane across the whole diagram, such as for the teams in a process. Every node lies in a group then. */
  @Prop({ reflect: true }) lanes = false;

  @State() scrolls = false;

  private base: HTMLElement | undefined;
  private readonly content = mutationObserver(() => this.place());
  private readonly size = resizeObserver(() => this.measure());

  connectedCallback(): void {
    this.content.observe(this.host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['id', 'from', 'to', 'label', 'step'],
    });
  }

  componentDidLoad(): void {
    if (this.base) {
      this.size.observe(this.base);
    }
  }

  componentDidRender(): void {
    this.measure();
  }

  disconnectedCallback(): void {
    this.content.disconnect();
    this.size.disconnect();
  }

  componentWillRender(): void {
    this.place();
  }

  // The places are custom properties, so they change nothing that the observer watches.
  private place(): void {
    const { direction, align, lanes, host } = this;
    const columns = arrange(host, { direction, align, lanes });
    host.style.setProperty('--_columns', String(columns || 1));
  }

  private measure(): void {
    this.scrolls = this.base !== undefined && this.base.scrollWidth > this.base.clientWidth;
  }

  render() {
    return (
      <div
        class="cf-diagram-canvas"
        part="base"
        role="group"
        aria-label={this.label || undefined}
        tabindex={this.scrolls ? 0 : undefined}
        ref={(one) => {
          this.base = one;
        }}
      >
        <div
          class={{
            'cf-diagram-canvas__drawing': true,
            'cf-diagram-canvas__drawing--down': this.direction === 'down',
            'cf-diagram-canvas__drawing--lanes': this.lanes,
          }}
          part="drawing"
        >
          <slot />
        </div>
      </div>
    );
  }
}
