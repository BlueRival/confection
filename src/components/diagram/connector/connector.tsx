// A connector joins two elements with a line that finds its own path around the other elements of the drawing.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { textOf } from '../../../shared/language/language';
import { LinkGroup, endOf } from './connector.group';
import type { Link } from './connector.group';
import { labelCenter } from './connector.labels';
import { levelOf } from './connector.level';
import type { Spot } from './connector.labels';
import { pathText } from './connector.route';
import type { Point } from './connector.route';
import { nameOf, sidesOf, usualSides } from './connector.helpers';
import type { NamedSide } from './connector.helpers';

/** The radius of the step circle and of the mark on a line that is not open, the space beside them, and about how wide a letter is before it is measured. */
const [STEP, MARK, SPACE, LETTER] = [11, 9, 6, 7];

/**
 * A connector joins two elements of a drawing by their ids: `from` and `to`. An end can be any element, such as a node, a card or a group. The connector finds its
 * path by itself. It bends around every other element that a connector beside it joins, and it is drawn again when an end moves or changes its size.
 *
 * Put the connectors beside the elements they join, in one parent. The nearest box around them that has a `position` is the area they are drawn in.
 *
 * A screen reader hears each connector as one sentence with the names of its ends, its label and its state.
 *
 * @part base - The drawing.
 * @part line - The line with its arrowheads.
 * @part label - The text on the line.
 * @part step - The circle with the number of the step.
 * @part mark - The mark on a line that is closed or broken.
 */
@Component({ tag: 'cf-connector', styleUrls: ['../../../shared/shadow-base.css', 'connector.css', 'connector.host.css'], shadow: true })
export class CfConnector {
  @Element() host!: HTMLElement;

  /** The id of the element where the connector starts. */
  @Prop({ reflect: true }) from = '';
  /** The id of the element where the connector ends. */
  @Prop({ reflect: true }) to = '';
  /** The line: solid, such as for data that moves; dashed, such as for an event; dotted, such as for a dependency. */
  @Prop({ reflect: true }) line: 'solid' | 'dashed' | 'dotted' = 'solid';
  /** Which ends have an arrowhead. */
  @Prop({ reflect: true }) arrows: 'end' | 'start' | 'both' | 'none' = 'end';
  /** Whether the path carries anything: open, closed on purpose, or broken. */
  @Prop({ reflect: true }) state: 'open' | 'closed' | 'broken' = 'open';
  /** The color of the line: 0 for neutral, or 1 to 8 for a chart color of the brand. */
  @Prop({ reflect: true }) color = 0;
  /** The text on the line. */
  @Prop({ reflect: true }) label = '';
  /** The number of a step, in a circle on the line. */
  @Prop({ reflect: true }) step?: number;
  /** The side of the first element where the connector leaves. Without it the connector picks the side. */
  @Prop() fromSide: NamedSide = 'auto';
  /** The side of the second element where the connector arrives. Without it the connector picks the side. */
  @Prop() toSide: NamedSide = 'auto';

  @State() points: readonly Point[] = [];
  @State() spot: Spot = { x: 0, y: 0, across: true };
  @State() textWidth = 0;
  @State() radius = 0;

  private group: LinkGroup | undefined;
  private readonly link: Link = {
    host: this.host,
    ends: () => [endOf(this.host, this.from), endOf(this.host, this.to)],
    sides: () => {
      const style = getComputedStyle(this.host);
      const [from, to] = usualSides(style.getPropertyValue('--cf-connector-sides'));
      const isRightToLeft = style.direction === 'rtl';
      return [
        sidesOf(this.fromSide === 'auto' ? from : this.fromSide, isRightToLeft),
        sidesOf(this.toSide === 'auto' ? to : this.toSide, isRightToLeft),
      ];
    },
    level: () => {
      const level = levelOf(getComputedStyle(this.host).getPropertyValue('--cf-connector-level'));
      return level && { ...level, side: this.outward() };
    },
    look: () => [this.line, this.color, this.state, this.arrows].join(' '),
    tag: () => ({ width: this.tagWidth(), beside: this.beside() }),
    draw: (path, spot) => {
      this.spot = spot;
      this.radius = Number.parseFloat(getComputedStyle(this.host).borderTopLeftRadius) || 0;
      this.points = path;
    },
  };

  connectedCallback(): void {
    this.group = LinkGroup.of(this.host);
    this.group?.join(this.link);
  }

  disconnectedCallback(): void {
    this.group?.leave(this.link);
  }

  @Watch('from')
  @Watch('to')
  @Watch('fromSide')
  @Watch('toSide')
  @Watch('line')
  @Watch('color')
  @Watch('state')
  @Watch('arrows')
  @Watch('label')
  @Watch('step')
  layoutChanged(): void {
    this.group?.changed();
  }

  componentDidRender(): void {
    const text = this.host.shadowRoot?.querySelector<SVGTextElement>('[part="label"]');
    const width = Math.ceil(text?.getComputedTextLength?.() ?? 0);
    if (width !== this.textWidth) {
      this.textWidth = width;
      this.group?.changed();
    }
  }

  // What a screen reader says: "Step 2, Shop to Orders, new order, Broken".
  private sentence(): string {
    const names = this.link.ends().map((end) => nameOf(end));
    const [from = '', to = ''] = this.arrows === 'start' ? names.toReversed() : names;
    const way = { end: 'fromTo', start: 'fromTo', both: 'connectorBothWays', none: 'connectorNoWay' }[this.arrows] ?? 'fromTo';
    const parts = [
      this.step === undefined ? '' : textOf(this.host, 'connectorStep', { step: this.step }),
      textOf(this.host, way, { from, to }),
      this.label,
      this.state === 'closed' ? textOf(this.host, 'connectorClosed') : '',
      this.state === 'broken' ? textOf(this.host, 'connectorBroken') : '',
    ];
    return parts.filter(Boolean).join(', ');
  }

  // The side where a connector from an element to itself goes: on in the direction of the text.
  private outward(): 1 | -1 {
    return getComputedStyle(this.host).direction === 'rtl' ? -1 : 1;
  }

  // A label lies beside a line that has a mark, and beside a small loop.
  private beside(): 0 | 1 | -1 {
    const isLoop = this.from !== '' && this.from === this.to;
    return isLoop ? this.outward() : this.state === 'open' ? 0 : 1;
  }

  // The width of the step and the label together.
  private tagWidth(): number {
    const [step, label] = [this.step === undefined ? 0 : 2 * STEP, this.label ? this.textWidth || this.label.length * LETTER : 0];
    return step + label + (step && label ? SPACE : 0);
  }

  // Where the label, the step and the mark are. A label moves off a line that has a mark.
  private places(): { readonly mark: Point; readonly step: Point; readonly label: Point } {
    const width = this.tagWidth();
    const { x, y } = labelCenter(this.spot, { width, beside: this.beside() });
    return {
      mark: this.spot,
      step: { x: x - width / 2 + STEP, y },
      label: { x: x + width / 2 - this.textWidth / 2, y },
    };
  }

  private heads(): VNode {
    return (
      <marker id="head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z" />
      </marker>
    );
  }

  private renderMark({ x, y }: Point): VNode | null {
    if (this.state === 'open') {
      return null;
    }
    const sign = this.state === 'broken' ? `M${x - 3} ${y - 3}l6 6m0 -6l-6 6` : `M${x - 4} ${y}h8`;
    return (
      <g part="mark" class="cf-connector__mark">
        <circle cx={x} cy={y} r={MARK} />
        <path d={sign} />
      </g>
    );
  }

  private renderStep({ x, y }: Point): VNode | null {
    return this.step === undefined ? null : (
      <g part="step" class="cf-connector__step">
        <circle class="cf-connector__step-circle" cx={x} cy={y} r={STEP} />
        <text class="cf-connector__step-number" x={x} y={y}>
          {this.step}
        </text>
      </g>
    );
  }

  render() {
    if (this.points.length === 0) {
      return null;
    }
    const places = this.places();
    const color = Math.trunc(this.color);
    const isColored = color >= 1 && color <= 8 && this.state === 'open';
    return (
      <svg
        part="base"
        class={`cf-connector cf-connector--${this.line} cf-connector--${this.state}`}
        style={isColored ? { '--_color': `var(--cf-color-dataviz-categorical-${color})` } : {}}
        role="img"
        aria-label={this.sentence()}
      >
        <defs>
          {this.heads()}
          {/* The line has a gap where its label and its step are, so both read well on any background. */}
          <mask id="gap" maskUnits="userSpaceOnUse" x="-100%" y="-100%" width="300%" height="300%">
            <rect x="-100%" y="-100%" width="300%" height="300%" fill="white" />
            <text class="cf-connector__label cf-connector__label--gap" x={places.label.x} y={places.label.y}>
              {this.label}
            </text>
            {this.step === undefined ? null : <circle cx={places.step.x} cy={places.step.y} r={STEP + 3} fill="black" />}
          </mask>
        </defs>
        <g mask="url(#gap)">
          <path
            part="line"
            class="cf-connector__line"
            d={pathText(this.points, this.radius)}
            marker-end={this.arrows === 'end' || this.arrows === 'both' ? 'url(#head)' : undefined}
            marker-start={this.arrows === 'start' || this.arrows === 'both' ? 'url(#head)' : undefined}
          />
        </g>
        {this.renderMark(places.mark)}
        {this.renderStep(places.step)}
        {this.label ? (
          <text part="label" class="cf-connector__label" x={places.label.x} y={places.label.y}>
            {this.label}
          </text>
        ) : null}
      </svg>
    );
  }
}
