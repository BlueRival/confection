// A review decision lays out a request, its evidence, and the decision. It renders the review decision inside its shadow root.
import { Component, Element, Prop, Watch, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { headingTag } from '../../../shared/heading';
import type { HeadingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';
import type { ReviewCheck } from './review-decision.types';
import { textOf } from '../../../shared/language/language';
import { stateWord } from '../../../shared/language/state-words';

// The status pill tone of each evidence result word.
const TONES: Record<string, string> = { Passed: 'success', Attached: 'success', 'Needs attention': 'warning', Failed: 'error', Missing: 'error' };
// The icon, the pill tone, and the pill word of each recorded decision.
type ResultLook = readonly ['success' | 'warning' | 'error', string, string];
const APPROVED: ResultLook = ['success', 'success', 'Approved'];
const RESULTS: Record<string, ResultLook> = {
  approved: APPROVED,
  returned: ['warning', 'warning', 'Returned'],
  rejected: ['error', 'error', 'Rejected'],
};

/**
 * A review decision is the screen where a reviewer reads a request and its evidence, records one decision with a reason,
 * and submits it. The element lays the three parts out and draws the evidence list and the recorded result. The summary
 * and the decision panel are content between the tags, and the page owns the flow: the choice, the reason, the checks,
 * and the confirmation.
 *
 * @slot summary - The request as a key-value list. Drawn under the `summary-heading`.
 * @slot decision - The decision form: the choice, the reason, and the submit button. Drawn under the `decision-heading`.
 *   Hidden when `result` is set.
 * @slot result-actions - The link or button after the result text, such as "Back to approvals".
 * @part base - The layout: summary and evidence beside the decision panel from the wide range.
 * @part main - The column that holds the summary and the evidence.
 * @part summary - The summary region.
 * @part summary-heading - The summary heading.
 * @part evidence - The evidence region.
 * @part evidence-heading - The evidence heading.
 * @part evidence-list - The list of checks.
 * @part check - One check with its name, detail, and result.
 * @part decision - The decision panel.
 * @part decision-heading - The decision heading.
 * @part result - The recorded decision, which replaces the decision panel.
 * @part result-title - The result heading. It takes focus when a decision is recorded.
 * @part result-text - The sentence that says what happens next.
 * @part result-actions - The region that holds the result actions.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-review-decision',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/slotted-container.css',
    '../../../shared/visually-hidden-text.css',
    '../../layout-primitives/stack/stack.css',
    '../../layout-primitives/cluster/cluster.css',
    '../../text-styles/section-heading/section-heading.css',
    '../../status/status-pill/status-pill.css',
    '../../actions/link/link.css',
    '../../media/icon/icon.css',
    'review-decision.css',
    'review-decision.host.css',
  ],
  shadow: true,
})
export class CfReviewDecision {
  @Element() host!: HTMLElement;

  /** The heading above the summary of the request. Without it, the text `summary` of the language of the page: "Summary" in English. */
  @Prop() summaryHeading?: string;
  /** The heading above the evidence. Without it, the text `evidence` of the language of the page: "Evidence" in English. */
  @Prop() evidenceHeading?: string;
  /** The heading above the decision. Without it, the text `decision` of the language of the page: "Decision" in English. */
  @Prop() decisionHeading?: string;
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The decision that was recorded: approved, returned, or rejected. When set, it replaces the decision panel. */
  @Prop({ reflect: true }) result: '' | 'approved' | 'returned' | 'rejected' = '';
  /** The heading of the recorded decision. */
  @Prop() resultHeading = '';
  /** The paragraph under the heading of the recorded decision. */
  @Prop() resultText = '';
  /** The checks and documents the reviewer needs, each with a name, a detail, and a result (Passed, Needs attention, Failed, Attached, or Missing). Set as a property, not an attribute. */
  @Prop() evidence: ReviewCheck[] = [];

  private readonly slots = new SlotWatcher(() => this.host);
  // A recorded decision takes focus when it is recorded. A result that is there at load does not.
  private focusWanted = false;

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  @Watch('result')
  onResultChange(): void {
    this.focusWanted = true;
  }

  componentDidRender(): void {
    const wanted = this.focusWanted;
    this.focusWanted = false;
    if (wanted && this.result) {
      this.host.shadowRoot?.querySelector<HTMLElement>('[part="result-title"]')?.focus();
    }
  }

  private renderCheck(check: ReviewCheck) {
    const tone = TONES[check.result];
    return (
      <li part="check" class="cf-review-decision__check">
        <span class="cf-review-decision__check-name">{check.name}</span>
        <p class="cf-review-decision__check-detail">
          {check.detail}
          {check.link ? ' ' : null}
          {check.link ? (
            <a class="cf-link" href={check.href ?? '#'}>
              {check.link}
            </a>
          ) : null}
        </p>
        <span class="cf-review-decision__check-result">
          <span class={{ 'cf-status-pill': true, [`cf-status-pill--${tone}`]: Boolean(tone) }}>{stateWord(this.host, check.result)}</span>
        </span>
      </li>
    );
  }

  private renderResult(Heading: HeadingTag) {
    const [iconName, tone, word] = RESULTS[this.result] ?? APPROVED;
    const classes = { 'cf-review-decision__result': true, [`cf-review-decision__result--${this.result}`]: tone !== 'success' };
    return (
      <section part="result" class={classes} aria-labelledby="result-title">
        <div class="cf-cluster cf-cluster--tight">
          <Icon name={iconName} class="cf-icon" />
          <span class={`cf-status-pill cf-status-pill--${tone}`}>{stateWord(this.host, word)}</span>
        </div>
        <Heading part="result-title" class="cf-review-decision__result-title" id="result-title" tabIndex={-1}>
          {this.resultHeading}
        </Heading>
        {this.resultText ? (
          <p part="result-text" class="cf-review-decision__result-text">
            {this.resultText}
          </p>
        ) : null}
        {this.slots.has('result-actions') ? (
          <div part="result-actions">
            <slot name="result-actions"></slot>
          </div>
        ) : null}
      </section>
    );
  }

  private renderMain(Heading: HeadingTag) {
    const checks = this.evidence ?? [];
    return (
      <div part="main" class="cf-review-decision__main">
        {this.slots.has('summary') ? (
          <div part="summary" class="cf-stack cf-slotted-container">
            <Heading part="summary-heading" class="cf-section-heading">
              {this.summaryHeading ?? textOf(this.host, 'summary')}
            </Heading>
            <slot name="summary"></slot>
          </div>
        ) : null}
        {checks.length ? (
          <div part="evidence" class="cf-stack">
            <Heading part="evidence-heading" class="cf-section-heading">
              {this.evidenceHeading ?? textOf(this.host, 'evidence')}
            </Heading>
            <ul part="evidence-list" class="cf-review-decision__evidence">
              {checks.map((check) => this.renderCheck(check))}
            </ul>
          </div>
        ) : null}
      </div>
    );
  }

  private renderDecision(Heading: HeadingTag) {
    if (this.result) {
      return this.renderResult(Heading);
    }
    return this.slots.has('decision') ? (
      <div part="decision" class="cf-review-decision__decision">
        <Heading part="decision-heading" class="cf-section-heading">
          {this.decisionHeading ?? textOf(this.host, 'decision')}
        </Heading>
        <slot name="decision"></slot>
      </div>
    ) : null;
  }

  render() {
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <div part="base" class="cf-review-decision">
        {this.renderMain(Heading)}
        <div>{this.renderDecision(Heading)}</div>
      </div>
    );
  }
}
