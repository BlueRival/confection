// A sequence diagram: who sends what to whom, in the order of time. The page writes the participants and the messages, and the diagram works out every place.
import { Component, Element, Prop, State, forceUpdate, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { mutationObserver } from '../../../shared/observers';
import { ScrollWatch } from '../../../shared/scroll-watch';
import { itemText } from '../../../shared/slots';
import { spacesOf, timelineOf } from './sequence';
import type { Bar, Message, Row } from './sequence';

const [PLACE, LEVEL] = ['--cf-place', '--cf-connector-level'];
/** How many letters a step number takes in front of a label. */
const STEP = 4;
/** About how wide a letter of a label is, in rem. */
const LETTER = 0.45;
const COLORS = 8;

const isMessage = (element: Element): boolean => element.localName.endsWith('-connector');
const elementsIn = (host: Element): HTMLElement[] => [...host.children].filter((one) => one instanceof HTMLElement);
const isColor = (color: number): boolean => Number.isInteger(color) && color >= 1 && color <= COLORS;

/**
 * A sequence diagram shows who sends what to whom, in the order of time. Put a `diagram-node` in it for each participant, and then a `connector` for each
 * message, in the order in which they happen. The diagram draws the line of each participant and places every message on it.
 *
 * A dashed connector is a reply. A participant is busy from a message to its reply, and the diagram shows that as a bar. A connector from a participant to
 * itself is a step that it does alone.
 *
 * It scrolls sideways where it is wider than the page.
 *
 * @slot - The participants, and then the messages.
 * @part base - The area that scrolls.
 * @part drawing - The grid with the participants and their lines.
 * @part lifeline - The line under a participant.
 * @part busy - The bar on the line while the participant works on a message.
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

  @State() scrolls = false;

  private base: HTMLElement | undefined;
  private readonly content = mutationObserver(() => forceUpdate(this.host));
  private readonly scroll = new ScrollWatch(
    () => this.base,
    (scrolls) => {
      this.scrolls = scrolls;
    },
  );

  connectedCallback(): void {
    this.content.observe(this.host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['id', 'from', 'to', 'label', 'step', 'line', 'color'],
    });
  }

  componentDidLoad(): void {
    this.scroll.connect();
  }

  componentDidRender(): void {
    this.scroll.measure();
  }

  disconnectedCallback(): void {
    this.content.disconnect();
    this.scroll.disconnect();
  }

  // Each connector between two participants, as a message. Another one draws nothing.
  private messages(participants: readonly HTMLElement[]): { readonly connector: HTMLElement; readonly message: Message }[] {
    const numberOf = (connector: Element, end: string): number => participants.findIndex(({ id }) => id !== '' && id === itemText(connector, end));
    return elementsIn(this.host)
      .filter(isMessage)
      .map((connector) => ({
        connector,
        message: {
          from: numberOf(connector, 'from'),
          to: numberOf(connector, 'to'),
          isReply: itemText(connector, 'line') === 'dashed',
          letters: itemText(connector, 'label').length + (connector.hasAttribute('step') ? STEP : 0),
        },
      }))
      .filter(({ connector, message: { from, to } }) => {
        connector.style.removeProperty(LEVEL);
        return from >= 0 && to >= 0;
      });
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

  private renderLine(participant: HTMLElement, column: number, bars: readonly Bar[]): VNode {
    const color = Number(participant.getAttribute('color'));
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
    const participants = elementsIn(this.host).filter((one) => !isMessage(one));
    const found = this.messages(participants);
    const messages = found.map(({ message }) => message);
    const { height, rows, bars } = timelineOf(messages);
    participants.forEach((one, index) => one.style.setProperty(PLACE, `1 / ${2 * index + 1}`));
    found.forEach(({ connector }, index) => connector.style.setProperty(LEVEL, levelText(rows[index], height)));
    return (
      <div
        class="cf-sequence-diagram"
        part="base"
        role="group"
        aria-label={this.label || undefined}
        tabindex={this.scrolls ? 0 : undefined}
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
          <slot />
        </div>
      </div>
    );
  }
}

/** The level of a message, measured from the lower edge, because the participants above can have any height. */
const levelText = (row: Row | undefined, height: number): string => (row ? [height - row.y, ...row.insets, row.drop].join(' ') : '');
