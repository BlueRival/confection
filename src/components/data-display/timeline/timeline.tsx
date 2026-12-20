// Events in the order they happened, joined by a line.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { ChildItems, itemText } from '../../../shared/slots';
import type { TimelineEvent } from './timeline.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { events: [] as TimelineEvent[] };

// The mark of each kind of event. A kind that is not here has a plain dot, and an upcoming event has an empty ring.
const GLYPHS: ReadonlyMap<string, IconName> = new Map([
  ['info', 'info'],
  ['success', 'success'],
  ['warning', 'warning'],
  ['error', 'error'],
]);

interface DrawnEvent {
  readonly heading: string;
  readonly time: string;
  readonly datetime: string;
  readonly status: string;
  readonly detail: string | VNode;
}

/**
 * A timeline shows events in the order they happened, joined by a line. Each event is a `cf-timeline-event` between the
 * tags, with its title as the `heading` attribute, when it happened as the `time` attribute, and its detail as the
 * content. A list of events with plain text detail can also be set with the `events` property. The time is above the
 * heading, and beside the line where there is room.
 *
 * @slot - The events: `cf-timeline-event` elements.
 * @part base - The list, an `ol` element.
 * @part event - One event, an `li` element.
 * @part marker - The mark of an event on the line.
 * @part icon - The icon in the mark of an info, success, warning, or error event.
 * @part time - When the event happened, a `time` element.
 * @part title - The title of an event, a heading element at `heading-level`.
 * @part detail - The detail of an event.
 */
@Component({
  tag: 'cf-timeline',
  styleUrls: ['../../../shared/shadow-base.css', 'timeline.css', 'timeline.host.css'],
  shadow: true,
})
export class CfTimeline {
  @Element() host!: HTMLElement;

  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The events to show, as a list. Events with plain text detail, drawn before the events between the tags. */
  @Prop({ mutable: true }) events: TimelineEvent[] = [];

  private readonly items = new ChildItems(() => this.host, 'cf-timeline-event', 'event');

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfTimeline>(this, DEFAULTS);
  }

  private drawnEvents(): DrawnEvent[] {
    return [
      ...this.events.map(({ heading, time = '', datetime = '', status = 'neutral', detail = '' }) => ({ heading, time, datetime, status, detail })),
      ...this.items.elements.map((item, index) => ({
        heading: itemText(item, 'heading'),
        time: itemText(item, 'time'),
        datetime: itemText(item, 'datetime'),
        status: itemText(item, 'status'),
        detail: (item.textContent ?? '').trim() || item.children.length ? <slot name={this.items.slotName(index)}></slot> : '',
      })),
    ];
  }

  private renderMarker(status: string): VNode {
    const glyph = GLYPHS.get(status);
    const kind = glyph || status === 'upcoming' ? status : 'neutral';
    return (
      <span class="cf-timeline__rail" aria-hidden="true">
        <span part="marker" class={`cf-timeline__marker cf-timeline__marker--${kind}`}>
          {glyph ? <Icon name={glyph} class="cf-timeline__icon" /> : null}
        </span>
      </span>
    );
  }

  private renderEvent({ heading, time, datetime, status, detail }: DrawnEvent): VNode {
    const Heading = headingTag(this.headingLevel);
    return (
      <li part="event" class="cf-timeline__event">
        {this.renderMarker(status)}
        {time ? (
          <time part="time" class="cf-timeline__time" dateTime={datetime || undefined}>
            {time}
          </time>
        ) : null}
        <div class="cf-timeline__content">
          <Heading part="title" class="cf-timeline__title">
            {heading}
          </Heading>
          {detail ? (
            <div part="detail" class="cf-timeline__detail">
              {detail}
            </div>
          ) : null}
        </div>
      </li>
    );
  }

  render() {
    const events = this.drawnEvents();
    return (
      <div class="cf-timeline">
        <ol part="base" class={{ 'cf-timeline__list': true, 'cf-timeline__list--timed': events.some(({ time }) => time !== '') }} role="list">
          {events.map((event) => this.renderEvent(event))}
        </ol>
      </div>
    );
  }
}
