// Implements components/stepper/spec.md, spec version 0.2.0. Renders the css-elements stepper inside its shadow root.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { StepperStep } from './stepper.types';
import { mutationObserver } from '../../../shared/observers';

const STATUS: Readonly<Record<string, string>> = { done: 'Completed', current: 'Current step', upcoming: 'Not started', error: 'Has errors' };

/**
 * A stepper shows the steps of a process and where the user is. Each step is a `bx-stepper-step` between the tags. The
 * `current` attribute is the position of the current step: the steps before it are completed and the steps after it
 * have not started. A completed step with an `href` is a link back to it, unless `no-links` is set.
 *
 * @slot - The steps, as `bx-stepper-step` tags, in order.
 * @part base - The ordered list, and the container that the narrow range responds to.
 * @part step - One step.
 * @part marker - The circle that shows the state of the step.
 * @part label - The name of the step.
 * @part link - The link inside the label of a completed step or a step with errors.
 * @part status - The word for the state of the step.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-stepper',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'stepper.css', 'stepper.host.css'],
  shadow: true,
})
export class BxStepper {
  @Element() host!: HTMLElement;

  /** The accessible name of the stepper. */
  @Prop() label = 'Progress';
  /** The position of the current step, counted from 1. */
  @Prop() current = 1;
  /** The position of the step that has errors, counted from 1. 0 means no step has errors. */
  @Prop() errorStep = 0;
  /** Draws the steps one under the other. */
  @Prop({ reflect: true }) vertical = false;
  /** Leaves out the links of the completed steps. */
  @Prop({ reflect: true }) noLinks = false;
  /** Set this array of { label, href } instead of the child tags. */
  @Prop({ mutable: true }) steps: StepperStep[] = [];

  private readonly changes = mutationObserver(() => forceUpdate(this.host));

  connectedCallback(): void {
    this.changes.observe(this.host, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['href'] });
  }

  disconnectedCallback(): void {
    this.changes.disconnect();
  }

  // The steps: the `steps` property when it is set, otherwise the child tags.
  private levels(): readonly StepperStep[] {
    if (this.steps?.length) return this.steps;
    return [...this.host.children].filter((child) => child.localName === 'bx-stepper-step')
      .map((child) => ({ label: (child.textContent ?? '').trim(), href: child.getAttribute('href') ?? '' }));
  }

  private stateOf(n: number): string {
    if (n === this.errorStep) return 'error';
    if (n < this.current) return 'done';
    return n === this.current ? 'current' : 'upcoming';
  }

  private marker(state: string, n: number) {
    if (state === 'done') return <Icon name="check" class="bx-stepper__marker-icon" />;
    return state === 'error' ? <Icon name="error" class="bx-stepper__marker-icon" /> : n;
  }

  private renderStep({ label, href }: StepperStep, i: number) {
    const n = i + 1;
    const state = this.stateOf(n);
    const linked = !this.noLinks && href && (state === 'done' || state === 'error');
    return (
      <li part="step" class={`bx-stepper__step bx-stepper__step--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
        <span part="marker" class="bx-stepper__marker" aria-hidden="true">{this.marker(state, n)}</span>
        <span part="label" class="bx-stepper__label">{linked ? <a part="link" class="bx-stepper__link" href={href}>{label}</a> : label}</span>
        <span part="status" class="bx-stepper__status">{STATUS[state]}</span>
      </li>
    );
  }

  render() {
    return (
      <ol part="base" class={{ 'bx-stepper': true, 'bx-stepper--vertical': this.vertical }} aria-label={this.label || 'Progress'}>
        {this.levels().map((step, i) => this.renderStep(step, i))}
      </ol>
    );
  }
}
