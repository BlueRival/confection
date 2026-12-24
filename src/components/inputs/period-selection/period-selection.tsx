// Implements components/period-selection/spec.md, spec version 0.2.0. Renders the css-elements period selection inside its
// shadow root.
import { Component, Element, Prop, State, Watch, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { fiscalStartHint, formatNumeric, periodWords, todayOf } from '../../../shared/dates';
import { headingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';
import { EXAMPLES, appliedFor, checkRange, presetsIn } from './period-selection.helpers';
import type { AppliedPeriod, PeriodPreset, RangeError } from './period-selection.types';
import { languageOf, textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

const DEFAULT_PERIOD = 'last30';

/**
 * Period selection lets a user choose the time period a page reports on, and states that period in words above the
 * data. The user picks a preset, or "Custom range" and types two dates. The data is the content between the tags. The
 * element does not know the data: it fires `cf-period-change` with the new range, and the page puts the matching
 * numbers between the tags. Today is the current date in the time zone of `time-zone` (an IANA name such as "Europe/Paris"), or in the
 * reader's time zone when `time-zone` is not set, unless `today` is set.
 *
 * @slot - The data under the controls: the numbers, chart, or table that the period controls.
 * @fires cf-period-change - When the shown period changes, and once when the element first shows a period. Detail:
 *   `{ start, end, label, period }`. `start` and `end` are ISO dates, `label` is the period in words, and `period` is
 *   the preset or `custom`.
 * @part base - The outer container.
 * @part controls - The panel that holds the select, the date fields, and the button.
 * @part error-summary - The summary of the problems in a custom range.
 * @part select - The period select.
 * @part range-fields - The From and To fields and the Apply period button.
 * @part apply - The Apply period button.
 * @part statement - The period in words, as a heading.
 * @part data - The region that holds the data.
 * @part status - The live region that announces the new period.
 */
@Component({
  tag: 'cf-period-selection',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../layout-primitives/stack/stack.css',
    'period-selection.css',
    'period-selection.host.css',
  ],
  shadow: true,
})
export class CfPeriodSelection {
  @Element() host!: HTMLElement;

  /** The chosen period: a preset value or custom. */
  @Prop({ mutable: true, reflect: true }) period = DEFAULT_PERIOD;
  /** The date treated as today, as year-month-day. The default is the current date. */
  @Prop() today = '';
  /** The time zone that decides which day is today, as an IANA name. */
  @Prop() timeZone = '';
  /** The start of a custom range, as typed text such as 07/01/2026. */
  @Prop({ mutable: true }) from = '';
  /** The end of a custom range, as typed text such as 10/30/2026. */
  @Prop({ mutable: true }) to = '';
  /** The accessible name of the period controls. Without it, the text `reportingPeriod` of the language of the page: "Reporting period" in English. */
  @Prop() label?: string;
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The choices of the period field, each with a value and a label. */
  @Prop() presets?: PeriodPreset[];

  @State() applied: AppliedPeriod = { start: '', end: '', note: '', preset: DEFAULT_PERIOD };
  @State() errors: RangeError[] = [];
  @State() announcement = '';
  /** When the shown period changes, and once when the element first shows a period. Detail: `{ start, end, label, period }`. `start` and `end` are ISO dates, `label` is the period in words, and `period` is the preset or `custom`. */
  @Event({ eventName: 'cf-period-change', bubbles: true, composed: true, cancelable: false }) cfPeriodChange!: EventEmitter<{
    start: string;
    end: string;
    label: string;
    period: string;
  }>;

  private fired = '';
  private readonly slots = new SlotWatcher(() => this.host);

  private todayDate(): string {
    return todayOf(this.today, this.timeZone);
  }

  // The period in words, with the name of the preset in parentheses.
  private statement(): string {
    const { start, end, note } = this.applied;
    return `${periodWords(start, end, this.language)}${note ? ` (${note})` : ''}`;
  }

  private get language(): string {
    return languageOf(this.host);
  }

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillLoad(): void {
    this.applied = appliedFor(DEFAULT_PERIOD, this.todayDate(), this.language);
    // A custom range that is set in the markup is checked at once, so an invalid one shows its errors.
    if (this.period === 'custom' && (this.from || this.to)) {
      this.submit();
    }
    this.recompute();
  }

  @Watch('period')
  @Watch('today')
  @Watch('timeZone')
  recompute(): void {
    if (this.period === 'custom') {
      return;
    }
    this.applied = appliedFor(this.period, this.todayDate(), this.language);
    this.errors = [];
  }

  // Tells the page about a new range, once for each range.
  componentDidRender(): void {
    const { start, end, preset } = this.applied;
    if (this.fired === `${start}|${end}`) {
      return;
    }
    this.fired = `${start}|${end}`;
    this.cfPeriodChange.emit({ start, end, label: this.statement(), period: preset });
  }

  // Applies the custom range, or keeps the previous period and lists the problems. Returns true when it applied.
  private submit(): boolean {
    const { errors, start, end } = checkRange({ from: this.from, to: this.to }, this.todayDate(), this.language);
    this.errors = errors;
    if (errors.length) {
      return false;
    }
    this.applied = { start, end, note: '', preset: 'custom' };
    return true;
  }

  private readonly handleSubmit = (event: Event): void => {
    event.preventDefault();
    if (this.submit()) {
      this.announcement = textOf(this.host, 'showingPeriod', { period: this.statement() });
    }
  };

  // A preset applies at once and clears the custom dates. "Custom range" keeps the previous period until Apply.
  private readonly handlePeriod = (event: Event): void => {
    this.period = targetOf(event, HTMLInputElement).value;
    this.errors = [];
    if (this.period === 'custom') {
      return;
    }
    this.from = '';
    this.to = '';
    this.announcement = textOf(this.host, 'showingPeriod', { period: this.statement() });
  };

  private fieldError(id: string): string {
    return this.errors.find((error) => error.id === id)?.message ?? '';
  }

  private renderRange() {
    return (
      <div part="range-fields" class="cf-period-selection__range">
        <div class="cf-period-selection__field">
          <cf-text-input
            id="period-from"
            label={textOf(this.host, 'from')}
            hint={textOf(this.host, 'forExample', { example: formatNumeric(EXAMPLES.from, this.language) })}
            width="20"
            inputmode="numeric"
            autocomplete="off"
            value={this.from}
            error={this.fieldError('from')}
            onInput={(event: Event) => {
              this.from = targetOf(event, HTMLInputElement).value;
            }}
          ></cf-text-input>
        </div>
        <div class="cf-period-selection__field">
          <cf-text-input
            id="period-to"
            label={textOf(this.host, 'to')}
            hint={textOf(this.host, 'forExample', { example: formatNumeric(EXAMPLES.to, this.language) })}
            width="20"
            inputmode="numeric"
            autocomplete="off"
            value={this.to}
            error={this.fieldError('to')}
            onInput={(event: Event) => {
              this.to = targetOf(event, HTMLInputElement).value;
            }}
          ></cf-text-input>
        </div>
        <div class="cf-period-selection__actions">
          <cf-button part="apply" type="submit">
            {textOf(this.host, 'applyPeriod')}
          </cf-button>
        </div>
      </div>
    );
  }

  private renderControls() {
    const problems = this.errors.length;
    const hint = fiscalStartHint(this.language);
    return (
      <form
        part="controls"
        class="cf-period-selection"
        noValidate
        aria-label={this.label ?? textOf(this.host, 'reportingPeriod')}
        onSubmit={this.handleSubmit}
      >
        {problems ? (
          <cf-error-summary
            part="error-summary"
            heading={textOf(this.host, 'fixProblemsBeforePeriod', { count: problems })}
            errors={this.errors}
          ></cf-error-summary>
        ) : null}
        <div class="cf-period-selection__controls">
          <div class="cf-period-selection__field cf-period-selection__field--select">
            <cf-select
              part="select"
              id="period-select"
              label={textOf(this.host, 'period')}
              hint={hint}
              options={this.presets ?? presetsIn(this.language)}
              value={this.period}
              onChange={this.handlePeriod}
            ></cf-select>
          </div>
          {this.period === 'custom' ? this.renderRange() : null}
        </div>
      </form>
    );
  }

  render() {
    const { start, end, note } = this.applied;
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <div part="base" class="cf-stack">
        {this.renderControls()}
        <div class="cf-stack cf-stack--tight">
          <Heading part="statement" class="cf-period-selection__statement" id="statement">
            {periodWords(start, end, this.language)}
            {note ? [' ', <span class="cf-period-selection__detail">({note})</span>] : null}
          </Heading>
          {this.slots.has() ? (
            <div part="data" class="cf-period-selection__data">
              <slot></slot>
            </div>
          ) : null}
        </div>
        <p part="status" class="cf-visually-hidden-text" role="status">
          {this.announcement}
        </p>
      </div>
    );
  }
}
