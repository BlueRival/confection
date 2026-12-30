// A canvas for a diagram of nodes, groups and links. It draws them from data and places the nodes itself, from the links between them.
import { Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { reportMistakes } from '../../../shared/diagram/diagram-check';
import { linksOf, listsIn, wholeOf } from '../../../shared/diagram/diagram-data';
import type { DiagramData, DiagramNode } from '../../../shared/diagram/diagram-data';
import { drawLink, drawNode } from '../../../shared/diagram/diagram-parts';
import { ScrollWatch, scrollBox } from '../../../shared/scroll-watch';
import { SlotWatcher } from '../../../shared/slots';
import { arrange } from './arrange';
import type { Arranged } from './arrange';

// A group with what lies in it. It is written with h(), because HTML has an attribute `color` of its own, which is a text.
const drawGroup = ({ id, label, detail = '', border = 'solid', color = 0 }: DiagramNode, style: Record<string, string>, content: VNode[]): VNode =>
  h('cf-diagram-group', { part: 'group', id, style, label, detail, border, color }, content);

/**
 * A diagram canvas draws a diagram from data: a network, a system, a process, an organization. `data` holds the `nodes` and the `links` between them, in the order
 * in which they are read. A node that holds `nodes` is a group with a frame. The canvas places everything by itself: a node that a link leads to comes after the
 * node that the link comes from.
 *
 * To show something else in the place of a node, such as a card, put it in the canvas with `slot` set to the id of the node.
 *
 * It scrolls sideways where the diagram is wider than the page.
 *
 * @slot <id> - What shows in the place of the node with that id, such as a card or a form.
 * @part base - The area that scrolls.
 * @part drawing - The grid that the nodes lie in.
 * @part node - Each `diagram-node`.
 * @part group - Each `diagram-group`.
 * @part connector - Each `connector`.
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
  /** The diagram: its `nodes`, and the `links` between them by the ids of the nodes. */
  @Prop() data: DiagramData = { nodes: [] };
  /** Which way the diagram runs: across the page, or down it, such as for an organization. */
  @Prop({ reflect: true }) direction: 'across' | 'down' = 'across';
  /** Where a node lies that several others follow: in the middle of them, or level with the first of them, which keeps the main path of a process straight. */
  @Prop({ reflect: true }) align: 'center' | 'start' = 'center';
  /** Makes each group a lane across the whole diagram, such as for the teams in a process. Every node lies in a group then. */
  @Prop({ reflect: true }) lanes = false;

  @State() scrolls = false;

  private base: HTMLElement | undefined;
  private readonly slots = new SlotWatcher(() => this.host);
  private readonly scroll = new ScrollWatch(
    () => this.base,
    (scrolls) => {
      this.scrolls = scrolls;
    },
  );

  connectedCallback(): void {
    this.slots.connect();
  }

  componentWillRender(): void {
    reportMistakes(this.host, this.data);
  }

  componentDidLoad(): void {
    this.scroll.connect();
  }

  componentDidRender(): void {
    this.scroll.measure();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.scroll.disconnect();
  }

  // The inner lists are drawn before those that they lie in.
  private drawNodes(nodes: DiagramNode[], { nodes: styles, lists: spaces }: Arranged): VNode[] {
    const drawn = new Map<DiagramNode[], VNode[]>();
    for (const list of listsIn(nodes).toReversed()) {
      drawn.set(
        list,
        list.map((node) => {
          const style = styles.get(node) ?? {};
          return node.nodes
            ? drawGroup(node, { ...style, ...spaces.get(node.nodes) }, drawn.get(node.nodes) ?? [])
            : drawNode(node, style, Boolean(node.id) && this.slots.has(node.id));
        }),
      );
    }
    return drawn.get(nodes) ?? [];
  }

  render() {
    const { direction, align, lanes } = this;
    const data = wholeOf(this.data);
    const arranged = arrange(data, { direction, align, lanes });
    return (
      <div
        class="cf-diagram-canvas"
        part="base"
        {...scrollBox('group', this.label, this.scrolls)}
        ref={(one) => {
          this.base = one;
        }}
      >
        <div
          class={{
            'cf-diagram-canvas__drawing': true,
            'cf-diagram-canvas__drawing--down': direction === 'down',
            'cf-diagram-canvas__drawing--lanes': lanes,
          }}
          part="drawing"
          style={{ '--_columns': String(arranged.columns || 1), ...arranged.lists.get(data.nodes) }}
        >
          {this.drawNodes(data.nodes, arranged)}
          {linksOf(data).map((link) => drawLink(link, arranged.links.get(link) ?? {}))}
        </div>
      </div>
    );
  }
}
