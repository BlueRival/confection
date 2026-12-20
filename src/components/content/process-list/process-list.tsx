// Implements components/process-list/spec.md, spec version 0.2.0. Renders the css-elements process list inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { ChildItems, itemText } from '../../../shared/slots';
import type { ProcessListStep } from './process-list.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { steps: [] as ProcessListStep[] };

interface DrawnStep {
  readonly heading: string;
  readonly detail: string | VNode;
}

/**
 * A process list shows the steps of a procedure in order. Each step is a `cf-process-list-step` between the tags, with
 * its title as the `heading` attribute and its detail as the content. A list of steps with plain text detail can also
 * be set with the `steps` property. The `current` attribute marks one step as the current step.
 *
 * @slot - The steps: `cf-process-list-step` elements.
 * @part base - The list, an `ol` element.
 * @part step - One step, an `li` element. It holds the step number.
 * @part title - The title of a step, a heading element at `heading-level`.
 * @part detail - The detail of a step.
 */
@Component({
  tag: 'cf-process-list',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'process-list.css', 'process-list.host.css'],
  shadow: true,
})
export class CfProcessList {
  @Element() host!: HTMLElement;

  /** Draws the item with less space. */
  @Prop({ reflect: true }) compact = false;
  /** The number of the current step, counted from 1. 0 marks none. */
  @Prop({ reflect: true }) current = 0;
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The steps to show, as a list. Steps with plain text detail, drawn before the steps between the tags. */
  @Prop({ mutable: true }) steps: ProcessListStep[] = [];

  private readonly items = new ChildItems(() => this.host, 'cf-process-list-step', 'step');

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfProcessList>(this, DEFAULTS);
  }

  private drawnSteps(): DrawnStep[] {
    return [
      ...this.steps.map(({ heading, detail }) => ({ heading, detail: detail ?? '' })),
      ...this.items.elements.map((item, i) => ({
        heading: itemText(item, 'heading'),
        detail: (item.textContent ?? '').trim() || item.children.length ? <slot name={this.items.slotName(i)}></slot> : '',
      })),
    ];
  }

  private renderStep({ heading, detail }: DrawnStep, index: number): VNode {
    const Heading = headingTag(this.headingLevel);
    const isCurrent = this.current === index + 1;
    return (
      <li part="step" class="cf-process-list__step" aria-current={isCurrent ? 'step' : undefined}>
        <div class="cf-process-list__content">
          <Heading part="title" class="cf-process-list__title">
            {heading}
            {isCurrent ? <span class="cf-visually-hidden-text">{textOf(this.host, 'currentStepNote')}</span> : null}
          </Heading>
          {detail ? (
            <div part="detail" class="cf-process-list__detail">
              {detail}
            </div>
          ) : null}
        </div>
      </li>
    );
  }

  render() {
    return (
      <ol part="base" class={{ 'cf-process-list': true, 'cf-process-list--compact': this.compact }} role="list">
        {this.drawnSteps().map((step, index) => this.renderStep(step, index))}
      </ol>
    );
  }
}
