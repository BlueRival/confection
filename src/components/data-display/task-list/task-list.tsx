// Implements components/task-list/spec.md, spec version 0.2.0. Renders the css-elements task list inside its shadow root.
import { Component, Element, Method, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import type { TaskItem, TaskSection } from './task-list.types';
import { textOf } from '../../../shared/language/language';
import { stateWord } from '../../../shared/language/state-words';

const TONE: Record<string, string> = { 'Not started': 'neutral', 'In progress': 'info', Completed: 'success' };

/** What the submit part says: what is left to do, or that everything is done. */
function submitText(host: HTMLElement, total: number, remaining: number): string {
  if (total === 1) {
    return textOf(host, remaining ? 'completeTheTask' : 'taskComplete');
  }
  return remaining
    ? `${textOf(host, 'completeAllTasks', { count: total })} ${textOf(host, 'tasksRemain', { count: remaining })}`
    : textOf(host, 'allTasksComplete', { count: total });
}

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  sections: [] as TaskSection[],
};

/**
 * A task list shows the tasks of one piece of work in numbered sections, with a status for each task, a count of the
 * completed tasks, and a submit section that opens when every task is complete. A task that waits on other tasks is
 * shown as Cannot start yet, with no link, until those tasks are completed.
 *
 * `sections` is [{ heading, tasks: [{ id, name, hint, status, needs, needsText }] }]. `status` is `Not started`,
 * `In progress`, or `Completed`. `needs` lists the ids of the tasks that must be completed first, and `needsText` is the
 * hint to show while they are not. The section headings and the submit heading are headings at `heading-level`.
 *
 * @fires cf-task-open - The user selected a task link. detail: { id }. The page shows the task.
 * @fires cf-task-submit - The user selected the submit button, which is enabled when every task is complete.
 * @part base - The task list.
 * @part progress - The sentence with the counts. It is a polite live region.
 * @part section - A group of tasks.
 * @part heading - The numbered heading of a section.
 * @part number - The number of a section.
 * @part items - The list of tasks of a section.
 * @part task - One task row.
 * @part name - The name of a task.
 * @part link - The link of a task.
 * @part hint - The hint under the name of a task.
 * @part status - The status of a task.
 * @part submit - The final section.
 * @part submit-heading - The heading of the final section.
 * @part submit-text - The text that says when the button is available.
 * @part submit-button - The submit button.
 */
@Component({
  tag: 'cf-task-list',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'task-list.css',
    '../../status/status-pill/status-pill.css',
    '../../text-styles/section-heading/section-heading.css',
    'task-list.host.css',
  ],
  shadow: true,
})
export class CfTaskList {
  @Element() host!: HTMLElement;

  /** The level of the headings, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The heading of the submit section. */
  @Prop() submitHeading = '';
  /** The text of the submit button. The submit section is drawn only when this is set. */
  @Prop() submitLabel = '';
  /** The numbered sections, each with a heading and its tasks. */
  @Prop({ mutable: true }) sections: TaskSection[] = [];

  /** The user selected a task link. detail: { id }. The page shows the task. */
  @Event({ eventName: 'cf-task-open', bubbles: true, composed: true, cancelable: false }) cfTaskOpen!: EventEmitter<{ id: string }>;

  /** The user selected the submit button, which is enabled when every task is complete. */
  @Event({ eventName: 'cf-task-submit', bubbles: true, composed: true, cancelable: false }) cfTaskSubmit!: EventEmitter<void>;

  componentWillRender(): void {
    applyDefaults<CfTaskList>(this, DEFAULTS);
  }

  private allTasks(): readonly TaskItem[] {
    return this.sections.flatMap((section) => section.tasks ?? []);
  }

  // The stored status, except that a task that has not started and has tasks to wait for is Cannot start yet.
  private statusOf(task: TaskItem): string {
    if (task.status !== 'Not started' || !task.needs?.length) {
      return task.status;
    }
    const tasks = this.allTasks();
    return task.needs.every((id) => tasks.find((t) => t.id === id)?.status === 'Completed') ? 'Not started' : 'Cannot start yet';
  }

  /** Moves focus to the link of a task, for a page that returns to the list from the task. */
  @Method()
  async focusTask(id: string): Promise<void> {
    this.host.shadowRoot?.querySelector<HTMLElement>(`a[data-task="${id}"]`)?.focus();
  }

  private open(event: Event, id: string): void {
    event.preventDefault();
    this.cfTaskOpen.emit({ id });
  }

  private readonly handleSubmit = (): void => {
    this.cfTaskSubmit.emit();
  };

  private renderRow(task: TaskItem): VNode {
    const status = this.statusOf(task);
    const blocked = status === 'Cannot start yet';
    const pill = { 'cf-status-pill': true, [`cf-status-pill--${TONE[status]}`]: TONE[status] !== 'neutral' };
    return (
      <li part="task" class="cf-task-list__task">
        <div class="cf-task-list__body">
          <span part="name" class={{ 'cf-task-list__name': true, 'cf-task-list__name--blocked': blocked }}>
            {blocked ? (
              task.name
            ) : (
              <a
                part="link"
                class="cf-task-list__link"
                href={`#${task.id}`}
                data-task={task.id}
                onClick={(event: Event) => this.open(event, task.id)}
              >
                {task.name}
              </a>
            )}
          </span>
          <p part="hint" class="cf-task-list__hint">
            {blocked ? task.needsText : task.hint}
          </p>
        </div>
        {blocked ? (
          <span part="status" class="cf-task-list__status">
            {stateWord(this.host, status)}
          </span>
        ) : (
          <span part="status" class="cf-task-list__status">
            <span class={pill}>{stateWord(this.host, status)}</span>
          </span>
        )}
      </li>
    );
  }

  private renderSection(section: TaskSection, index: number): VNode {
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <section part="section" class="cf-task-list__section" aria-labelledby={`section-${index}`}>
        <Heading part="heading" class="cf-task-list__heading" id={`section-${index}`}>
          <span part="number" class="cf-task-list__number" aria-hidden="true">
            {index + 1}
          </span>
          {section.heading}
        </Heading>
        <ul part="items" class="cf-task-list__items">
          {(section.tasks ?? []).map((task) => this.renderRow(task))}
        </ul>
      </section>
    );
  }

  private renderSubmit(total: number, remaining: number): VNode {
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <section part="submit" class="cf-task-list__submit" aria-labelledby={this.submitHeading ? 'submit' : undefined}>
        {this.submitHeading ? (
          <Heading part="submit-heading" class="cf-section-heading" id="submit">
            {this.submitHeading}
          </Heading>
        ) : null}
        <p part="submit-text" class="cf-task-list__submit-text">
          {submitText(this.host, total, remaining)}
        </p>
        <cf-button part="submit-button" disabled={remaining > 0} onClick={this.handleSubmit}>
          {this.submitLabel}
        </cf-button>
      </section>
    );
  }

  render(): VNode {
    const tasks = this.allTasks();
    const done = tasks.filter((task) => task.status === 'Completed').length;
    return (
      <div part="base" class="cf-task-list">
        <p part="progress" class="cf-task-list__progress" role="status">
          {textOf(this.host, 'tasksCompleted', { done, count: tasks.length })}
        </p>
        {this.sections.map((section, index) => this.renderSection(section, index))}
        {this.submitLabel ? this.renderSubmit(tasks.length, tasks.length - done) : null}
      </div>
    );
  }
}
