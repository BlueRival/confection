// A sequence diagram: who sends what to whom, in the order of time. It draws the participants and the messages from data and works out every place.
import { Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { groupMistakes, reportMistakes } from '../../../shared/diagram/diagram-check';
import { wholeOf } from '../../../shared/diagram/diagram-data';
import type { DiagramData, DiagramLink, DiagramNode } from '../../../shared/diagram/diagram-data';
import { drawLink, drawNode } from '../../../shared/diagram/diagram-parts';
import { ScrollWatch, scrollBox } from '../../../shared/scroll-watch';
import { SlotWatcher } from '../../../shared/slots';
import { spacesOf, timelineOf } from './sequence';
import type { Bar, Message, Row } from './sequence';

/** How many letters a step number takes in front of a label. */
const STEP = 4;
/** About how wide a letter of a label is, in rem. */
const LETTER = 0.45;
const COLORS = 8;

const isColor = (color: number): boolean => Number.isInteger(color) && color >= 1 && color <= COLORS;

const messageOf = ({ from, to, line, label = '', step }: DiagramLink, participants: readonly DiagramNode[]): Message => ({
  from: participants.findIndex(({ id }) => id === from),
  to: participants.findIndex(({ id }) => id === to),
  isReply: line === 'dashed',
  letters: label.length + (step === undefined ? 0 : STEP),
});

/**
 * A sequence diagram shows who sends what to whom, in the order of time. It draws from data: the `nodes` are the participants, and the `links` are the messages
 * in the order in which they happen. The format is the one of `diagram-canvas`.
 *
 * A dashed link is a reply. A participant is busy from a message to its reply, and the diagram shows that as a bar. A link from a participant to itself is a step
 * that it does alone.
 *
 * To show something else in the place of a participant, put it in the diagram with `slot` set to the id of the participant.
 *
 * It scrolls sideways where it is wider than the page.
 *
 * @slot <id> - What shows in the place of the participant with that id.
 * @part base - The area that scrolls.
 * @part drawing - The grid with the participants and their lines.
 * @part lifeline - The line under a participant.
 * @part busy - The bar on the line while the participant works on a message.
 * @part node - Each participant, a `diagram-node`.
 * @part connector - Each message, a `connector`.
 */
@Component({
  tag: 'cf-sequence-diagram',
  styleUrls: ['../../../shared/shadow-base.css', 'sequence-diagram.css', 'sequence-diagram.host.css'],
  shadow: true,
})
export class CfSequenceDiagram {
  @Element() host!: HTMLElement;

  /** What the diagram shows, in one sentence. A screen reader says it before the content. */
  @Prop() label = '';

  /** The diagram: the participants as `nodes`, and the messages between them as `links`, by the ids of the participants. */
  @Prop() data: DiagramData = { nodes: [] };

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
    reportMistakes(this.host, this.data, groupMistakes(wholeOf(this.data).nodes));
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

  // The space after each participant. The participants themselves are at least 7rem wide, which is part of the room for a label.
  private columns(messages: readonly Message[], participants: number): string {
    return spacesOf(messages, participants)
      .flatMap((letters, index) => {
        const width = index === participants - 1 ? Math.max(0, letters * LETTER - 1.5) : Math.max(1.5, letters * LETTER - 3.5);
        return ['auto', `${width.toFixed(2)}rem`];
      })
      .join(' ');
  }

  private renderLine({ color = 0 }: DiagramNode, column: number, bars: readonly Bar[]): VNode {
    return (
      <div
        class="cf-sequence-diagram__lifeline"
        part="lifeline"
        aria-hidden="true"
        style={{ 'grid-column': String(column), ...(isColor(color) ? { '--_color': `var(--cf-color-dataviz-categorical-${color})` } : {}) }}
      >
        {bars.map(({ top, bottom }) => (
          <div class="cf-sequence-diagram__busy" part="busy" style={{ top: `${top}px`, height: `${bottom - top}px` }} />
        ))}
      </div>
    );
  }

  render() {
    const { nodes: participants, links: all } = wholeOf(this.data);
    const isParticipant = (end: string): boolean => participants.some(({ id }) => id === end);
    const links = all.filter(({ from, to }) => isParticipant(from) && isParticipant(to));
    const messages = links.map((link) => messageOf(link, participants));
    const { height, rows, bars } = timelineOf(messages);
    return (
      <div
        class="cf-sequence-diagram"
        part="base"
        {...scrollBox('group', this.label, this.scrolls)}
        ref={(one) => {
          this.base = one;
        }}
      >
        <div
          class="cf-sequence-diagram__drawing"
          part="drawing"
          style={{ 'grid-template-columns': this.columns(messages, participants.length), '--_time': `${height}px` }}
        >
          {participants.map((one, index) =>
            this.renderLine(
              one,
              2 * index + 1,
              bars.filter(({ who }) => who === index),
            ),
          )}
          {participants.map((one, index) => drawNode(one, { '--cf-place': `1 / ${2 * index + 1}` }, Boolean(one.id) && this.slots.has(one.id)))}
          {links.map((link, index) => drawLink(link, { '--cf-connector-level': levelText(rows[index], height) }))}
        </div>
      </div>
    );
  }
}

/** The level of a message, measured from the lower edge, because the participants above can have any height. */
const levelText = (row: Row | undefined, height: number): string => (row ? [height - row.y, ...row.insets, row.drop].join(' ') : '');
