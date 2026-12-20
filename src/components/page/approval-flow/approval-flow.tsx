// Implements layouts/approval-flow/spec.md, spec version 0.2.0. Renders the css-elements approval flow inside its shadow root.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { confirmDialog } from '../../../shared/confirmation-dialog/confirmation-dialog.helpers';
import { ACTIONS, MARKER_ICON, MARKER_WORD, MARKS, RESULT, TONES } from './approval-flow.helpers';
import type { ApprovalEvent, ApprovalState, StageMark } from './approval-flow.types';
import { textOf } from '../../../shared/language/language';
import { stateWord } from '../../../shared/language/state-words';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  /** The activity list, newest first: [{ date, text }]. */
  events: [] as ApprovalEvent[],
};

/**
 * An approval flow shows a request moving from submission through review to a decision, with its status, who acts
 * next, and by when. The element owns the state of the request: `state` sets the status pill, the marker of each stage,
 * the next-step panel, and the actions of the requester. The stages are `cf-approval-stage` tags between the tags, with
 * the stage name and the detail line as attributes. The request number, the next step, and the activity heading are
 * attributes, and the activity list is the `events` property: [{ date, text }]. The content between the tags is a
 * summary beside the flow, such as the request details.
 *
 * The element changes its own state when the requester acts, asks for confirmation before it withdraws a request,
 * announces the new state in a polite status region, and tells the page what happened with events.
 *
 * @slot - The summary beside the flow, such as a card with the request details. Add the stages as `cf-approval-stage` tags.
 * @fires cf-action - The requester selected an action. `detail.action` is `submit`, `delete`, `withdraw`, `resubmit`, or `restart`.
 * @fires cf-state-change - The element changed its own state after an action. `detail` is `{ state, previous, action }`.
 * @part base - The layout that holds the flow, the activity, and the summary.
 * @part card - The card around the flow.
 * @part flow - The flow: the header, the tracker, the next step, and the actions.
 * @part header - The region that holds the request number and the status pill.
 * @part number - The request number.
 * @part status-pill - The pill that names the state.
 * @part tracker - The ordered list of the stages.
 * @part stage - One stage.
 * @part marker - The marker of a stage.
 * @part stage-name - The name of a stage, with hidden text that gives its state.
 * @part stage-detail - The detail line of a stage.
 * @part next - The next-step panel.
 * @part next-who - The line that names who acts next.
 * @part next-when - The line that gives the date.
 * @part actions - The row of actions.
 * @part action - One action button.
 * @part activity - The region that holds the activity heading and list.
 * @part activity-title - The heading of the activity list.
 * @part events - The list of events, newest first.
 * @part event - One event.
 * @part summary - The region that holds the default slot.
 * @part status - The polite status region that announces a new state.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-approval-flow',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'approval-flow.css',
    '../../status/status-pill/status-pill.css',
    '../../text-styles/section-heading/section-heading.css',
    '../../layout-primitives/stack/stack.css',
    'approval-flow.host.css',
  ],
  shadow: true,
})
export class CfApprovalFlow {
  @Element() host!: HTMLElement;

  /** The requester selected an action. `detail.action` is `submit`, `delete`, `withdraw`, `resubmit`, or `restart`. */
  @Event({ eventName: 'cf-action', bubbles: true, composed: true, cancelable: false }) cfAction!: EventEmitter<{ action: string }>;
  /** The element changed its own state after an action. `detail` is `{ state, previous, action }`. */
  @Event({ eventName: 'cf-state-change', bubbles: true, composed: true, cancelable: false }) cfStateChange!: EventEmitter<{
    state: ApprovalState;
    previous: ApprovalState;
    action: string;
  }>;

  /** The status of the request: Draft, Submitted, In review, Approved, Returned, or Rejected. */
  @Prop({ reflect: true, mutable: true }) state: ApprovalState = 'Draft';
  /** The number of the request. */
  @Prop() number = '';
  /** Who acts next. */
  @Prop() nextWho = '';
  /** When the next step happens. */
  @Prop() nextWhen = '';
  /** The heading above the list of events. Without it, the text `activity` of the language of the page: "Activity" in English. */
  @Prop() activityHeading?: string;
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The events of the request, newest first, each with a date and a text. */
  @Prop({ mutable: true }) events: ApprovalEvent[] = [];

  @State() announcement = '';

  private readonly slots = new SlotWatcher(() => this.host);
  private readonly stageItems = new ChildItems(() => this.host, 'cf-approval-stage', 'stage');

  connectedCallback(): void {
    this.slots.connect();
    this.stageItems.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.stageItems.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfApprovalFlow>(this, DEFAULTS);
  }

  // The requester selected an action. The page hears it first. Then the element changes its own state.
  private async act(action: string): Promise<void> {
    this.cfAction.emit({ action });
    if (action === 'withdraw') {
      const confirmed = await confirmDialog({
        heading: textOf(this.host, 'withdrawHeading'),
        message: textOf(this.host, 'withdrawMessage', { request: this.number || textOf(this.host, 'thisRequest') }),
        confirmLabel: textOf(this.host, 'withdrawRequest'),
        cancelLabel: textOf(this.host, 'keepRequest'),
        variant: 'default',
      });
      if (confirmed) {
        this.change('Draft', action);
      }
      return;
    }
    const next = RESULT[action];
    if (next) {
      this.change(next, action);
    }
  }

  private change(state: ApprovalState, action: string): void {
    const previous = this.state;
    this.state = state;
    this.announcement = textOf(this.host, 'requestStatus', { state });
    this.cfStateChange.emit({ state, previous, action });
  }

  private renderStage(stage: Element, index: number, mark: StageMark): VNode {
    const glyph = MARKER_ICON[mark];
    return (
      <li
        part="stage"
        class={{ 'cf-approval-flow__stage': true, [`cf-approval-flow__stage--${mark}`]: true }}
        aria-current={mark === 'current' || mark === 'returned' || mark === 'rejected' ? 'step' : undefined}
      >
        <span part="marker" class="cf-approval-flow__marker" aria-hidden="true">
          {glyph ? <Icon name={glyph} class="cf-approval-flow__marker-icon" /> : index + 1}
        </span>
        <span part="stage-name" class="cf-approval-flow__stage-name">
          {itemText(stage, 'name')}
          <span class="cf-visually-hidden-text">: {textOf(this.host, MARKER_WORD[mark])}</span>
        </span>
        <span part="stage-detail" class="cf-approval-flow__stage-detail">
          {itemText(stage, 'detail')}
        </span>
      </li>
    );
  }

  private renderTracker(stages: Element[], marks: readonly StageMark[]): VNode {
    return (
      <ol part="tracker" class="cf-approval-flow__tracker" aria-label={textOf(this.host, 'requestProgress')}>
        {stages.map((stage, index) => this.renderStage(stage, index, marks[index] ?? 'upcoming'))}
      </ol>
    );
  }

  private renderNext(closed: boolean): VNode {
    return (
      <div part="next" class={{ 'cf-approval-flow__next': true, 'cf-approval-flow__next--closed': closed }}>
        <Icon name={closed ? 'check' : 'clock'} class="cf-approval-flow__next-icon" />
        <div class="cf-approval-flow__next-body">
          <p class="cf-approval-flow__next-label">{textOf(this.host, 'nextStep')}</p>
          {this.nextWho ? (
            <p part="next-who" class="cf-approval-flow__next-who">
              {this.nextWho}
            </p>
          ) : null}
          {this.nextWhen ? (
            <p part="next-when" class="cf-approval-flow__next-when">
              {this.nextWhen}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  private renderActivity(): VNode {
    const Title = headingTag(this.headingLevel, 2);
    return (
      <div part="activity" class="cf-stack">
        <Title part="activity-title" class="cf-section-heading">
          {this.activityHeading ?? textOf(this.host, 'activity')}
        </Title>
        <ol part="events" class="cf-approval-flow__activity">
          {this.events.map(({ date, text }) => (
            <li part="event" class="cf-approval-flow__event">
              <span class="cf-approval-flow__event-date">{date}</span>
              <p class="cf-approval-flow__event-text">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  private renderActions(): VNode | null {
    const actions = ACTIONS[this.state] ?? [];
    if (!actions.length) {
      return null;
    }
    return (
      <div part="actions" class="cf-approval-flow__actions">
        {actions.map(([variant, label, key]) => (
          <cf-button part="action" variant={variant} onClick={() => void this.act(key)}>
            {textOf(this.host, label)}
          </cf-button>
        ))}
      </div>
    );
  }

  private renderFlow(stages: Element[]): VNode {
    const tone = TONES[this.state] ?? '';
    return (
      <section part="flow" class="cf-approval-flow" aria-label={textOf(this.host, 'approvalStatus')}>
        <div part="header" class="cf-approval-flow__header">
          {this.number ? (
            <span part="number" class="cf-approval-flow__number">
              {this.number}
            </span>
          ) : null}
          <span part="status-pill" class={{ 'cf-status-pill': true, [`cf-status-pill--${tone}`]: Boolean(tone) }}>
            {stateWord(this.host, this.state)}
          </span>
        </div>
        {stages.length ? this.renderTracker(stages, MARKS[this.state] ?? MARKS['Draft'] ?? []) : null}
        {this.nextWho || this.nextWhen ? this.renderNext(this.state === 'Rejected') : null}
        {this.renderActions()}
      </section>
    );
  }

  render(): VNode {
    // Reading the stages first gives each its slot name, so the default slot holds only the summary.
    const stages = this.stageItems.elements;
    const hasSummary = this.slots.has();
    return (
      <div part="base" class={{ 'cf-approval-flow__layout': hasSummary }}>
        <div class="cf-stack cf-stack--loose">
          <cf-card part="card">{this.renderFlow(stages)}</cf-card>
          {this.events?.length ? this.renderActivity() : null}
        </div>
        {hasSummary ? (
          <div part="summary">
            <slot></slot>
          </div>
        ) : null}
        <p part="status" class="cf-visually-hidden-text" role="status" aria-live="polite">
          {this.announcement}
        </p>
      </div>
    );
  }
}
