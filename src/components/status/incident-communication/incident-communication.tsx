// Implements components/incident-communication/spec.md, spec version 0.2.0. Renders the css-elements incident communication entry inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import type { HeadingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';
import type { AffectedService, IncidentUpdate } from './incident-communication.types';
import { textAround, textOf } from '../../../shared/language/language';
import { stateWord } from '../../../shared/language/state-words';

// The pill tone of each stage and of each service status. A word that is not listed gets the neutral pill.
const STAGE_TONES: Readonly<Record<string, string>> = { investigating: 'error', identified: 'warning', monitoring: 'warning', resolved: 'success' };
const STATUS_TONES: Readonly<Record<string, string>> = { operational: 'success', degraded: 'warning', outage: 'error', maintenance: 'info' };

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { updates: [] as IncidentUpdate[], affected: [] as AffectedService[] };

const pill = (tone: string, word: string): VNode => (
  <span part="status" class={`cf-status-pill${tone ? ` cf-status-pill--${tone}` : ''}`}>
    {word}
  </span>
);

/**
 * Incident communication tells users about an incident from first notice to resolution: what is affected, what they
 * should do now, and when the next update comes. The title, the eyebrow, the stage word, the action text, and the
 * next update time are attributes. The `stage` attribute is `Investigating`, `Identified`, `Monitoring`, or
 * `Resolved`, and the element picks the pill tone. The updates are the `updates` property, an array of
 * `{ stage, at, datetime, text }` with the newest first. The affected services are the `affected` property, an array
 * of `{ name, status }` where status is `Operational`, `Degraded`, `Outage`, or `Maintenance`. Links, such as the
 * link to the service status, go between the tags. The banner that every affected page shows is a separate `alert-banner`.
 *
 * @slot - Links in the side column, such as "View service status".
 * @part base - The entry.
 * @part header - The row that holds the eyebrow, the title, and the stage pill.
 * @part eyebrow - The line above the title.
 * @part title - The heading element.
 * @part status - A status pill: the stage in the header, the stage of an update, or the status of a service.
 * @part main - The main column.
 * @part action - The block that says what to do now.
 * @part updates - The ordered list of updates, newest first.
 * @part update - One update.
 * @part side - The side column.
 * @part affected - The list of affected services.
 * @part next - The line with the time of the next update.
 * @part links - The region that holds the default slot.
 */
@Component({
  tag: 'cf-incident-communication',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    '../../layout-primitives/stack/stack.css',
    '../../../shared/status-pill.css',
    'incident-communication.css',
    'incident-communication.host.css',
  ],
  shadow: true,
})
export class CfIncidentCommunication {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The stage of the incident: Investigating, Identified, Monitoring, or Resolved. */
  @Prop({ reflect: true }) stage: '' | 'Investigating' | 'Identified' | 'Monitoring' | 'Resolved' = '';
  /** What users should do now. Shown only when set. */
  @Prop() action = '';
  /** The time of the next update, as the text to show. */
  @Prop() nextUpdate = '';
  /** The time of the next update in a form a program can read. */
  @Prop() nextUpdateDatetime = '';
  /** The updates, newest first, each with a stage, a time, and a text. */
  @Prop({ mutable: true }) updates: IncidentUpdate[] = [];
  /** The services affected, each with a name and a status. */
  @Prop({ mutable: true }) affected: AffectedService[] = [];

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfIncidentCommunication>(this, DEFAULTS);
  }

  private renderUpdates(Label: HeadingTag): VNode {
    return (
      <section class="cf-stack cf-stack--tight" aria-labelledby="updates-heading">
        <Label class="cf-incident-communication__label" id="updates-heading">
          {textOf(this.host, 'updatesNewestFirst')}
        </Label>
        <ol part="updates" class="cf-incident-communication__updates">
          {this.updates.map((update, index) => {
            const tone = STAGE_TONES[String(update.stage).toLowerCase()] ?? '';
            const current = index === 0 ? ' cf-incident-communication__update--current' : '';
            return (
              <li part="update" class={`cf-incident-communication__update${tone ? ` cf-incident-communication__update--${tone}` : ''}${current}`}>
                <div class="cf-incident-communication__update-head">
                  {pill(tone, stateWord(this.host, String(update.stage)))}
                  <span class="cf-incident-communication__time">
                    <time dateTime={update.datetime || undefined}>{update.at}</time>
                  </span>
                </div>
                <p class="cf-incident-communication__text">{update.text}</p>
              </li>
            );
          })}
        </ol>
      </section>
    );
  }

  private renderAffected(Label: HeadingTag): VNode {
    return (
      <section class="cf-stack cf-stack--tight" aria-labelledby="affected-heading">
        <Label class="cf-incident-communication__label" id="affected-heading">
          {textOf(this.host, 'affectedServices')}
        </Label>
        <ul part="affected" class="cf-incident-communication__affected">
          {this.affected.map((service) => (
            <li class="cf-incident-communication__service">
              <span>{service.name}</span>
              {pill(STATUS_TONES[String(service.status).toLowerCase()] ?? '', stateWord(this.host, String(service.status)))}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  private renderAction(Label: HeadingTag): VNode {
    return (
      <div part="action" class="cf-incident-communication__action">
        <Label class="cf-incident-communication__action-title">{textOf(this.host, 'whatToDoNow')}</Label>
        <p class="cf-incident-communication__action-text">{this.action}</p>
      </div>
    );
  }

  render() {
    const Title = headingTag(this.headingLevel, 2);
    const Inner = headingTag(Math.min(6, (Number(this.headingLevel) || 2) + 1), 3);
    return (
      <article part="base" class="cf-incident-communication" aria-labelledby="title">
        <header part="header" class="cf-incident-communication__header">
          <div class="cf-incident-communication__heading">
            {this.eyebrow ? (
              <p part="eyebrow" class="cf-eyebrow-label">
                {this.eyebrow}
              </p>
            ) : null}
            <Title part="title" class="cf-incident-communication__title" id="title">
              {this.heading}
            </Title>
          </div>
          {this.stage ? pill(STAGE_TONES[this.stage.toLowerCase()] ?? '', stateWord(this.host, this.stage)) : null}
        </header>
        <div class="cf-incident-communication__layout">
          <div part="main" class="cf-incident-communication__main">
            {this.action ? this.renderAction(Inner) : null}
            {this.updates.length ? this.renderUpdates(Inner) : null}
          </div>
          <aside part="side" class="cf-incident-communication__side">
            {this.affected.length ? this.renderAffected(Inner) : null}
            {this.nextUpdate ? (
              <p part="next" class="cf-incident-communication__next">
                {textAround(this.host, 'nextUpdateBy', { time: <time dateTime={this.nextUpdateDatetime || undefined}>{this.nextUpdate}</time> })}
              </p>
            ) : null}
            {this.slots.has() ? (
              <div part="links">
                <slot></slot>
              </div>
            ) : null}
          </aside>
        </div>
      </article>
    );
  }
}
