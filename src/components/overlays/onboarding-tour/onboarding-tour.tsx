// Implements components/onboarding-tour/spec.md, spec version 0.1.0. Renders the css-elements onboarding tour inside
// its shadow root: a layer fixed over the window, with a ring over the target and a panel beside it.
import { Component, Element, Event, Method, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { deepActiveElement, toPixels, within } from './onboarding-tour.helpers';
import type { Box } from './onboarding-tour.helpers';
import type { TourStep } from './onboarding-tour.types';
import { textOf } from '../../../shared/language/language';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { steps: [] as TourStep[] };

const OPPOSITE: Readonly<Record<string, string>> = { bottom: 'top', top: 'bottom', start: 'end', end: 'start' };

interface Metrics {
  readonly edge: number;
  readonly gap: number;
  readonly rtl: boolean;
  readonly width: number;
  readonly height: number;
}

/**
 * A sequence of tips anchored to elements on the page. Use it rarely: it must be started by the user ("Take a tour"),
 * or on a first visit with a dismissal that the consumer stores. Each step is
 * `{ target, heading, body, placement }`. `target` is a CSS selector or an element and is optional: a step without a
 * target is centered. `placement` is `bottom` (default), `top`, `start`, or `end`.
 *
 * @fires cf-step-change - When a step is shown. `detail` has `index`, `previousIndex` (-1 for the first step), `count`,
 *   and `step`.
 * @fires cf-complete - When the user chooses Done on the last step.
 * @fires cf-skip - When the user ends the tour early. `detail.reason` is `button` or `escape`, and `detail.index` is the
 *   step shown.
 * @part ring - The outline drawn around the target.
 * @part panel - The floating step panel.
 * @part count - The text "Step 2 of 5".
 * @part heading - The step heading.
 * @part body - The step text.
 * @part actions - The row of buttons.
 * @part skip - The Skip tour button.
 * @part back - The Back button.
 * @part next - The Next or Done button.
 */
@Component({
  tag: 'cf-onboarding-tour',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'onboarding-tour.css',
    'onboarding-tour.host.css',
  ],
  shadow: true,
})
export class CfOnboardingTour {
  @Element() host!: HTMLElement;

  /** Whether the tour is showing. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The steps to show, as a list. */
  @Prop({ mutable: true }) steps: TourStep[] = [];
  /** The position of the step shown, counted from 0. */
  @Prop({ mutable: true }) index = 0;

  @State() _centered = false;
  /** When a step is shown. `detail` has `index`, `previousIndex` (-1 for the first step), `count`, and `step`. */
  @Event({ eventName: 'cf-step-change', bubbles: true, composed: true, cancelable: false }) cfStepChange!: EventEmitter<{
    index: number;
    previousIndex: number;
    count: number;
    step: TourStep | undefined;
  }>;
  /** When the user chooses Done on the last step. */
  @Event({ eventName: 'cf-complete', bubbles: true, composed: true, cancelable: false }) cfComplete!: EventEmitter<{ count: number }>;
  /** When the user ends the tour early. `detail.reason` is `button` or `escape`, and `detail.index` is the step shown. */
  @Event({ eventName: 'cf-skip', bubbles: true, composed: true, cancelable: false }) cfSkip!: EventEmitter<{ reason: string; index: number }>;

  private readonly uid = `cf-onboarding-tour-${++nextId}`;
  private previous = -1;
  private shown = false;
  private returnTo: Element | null = null;
  private targetElement: Element | null = null;
  private seen: { open: boolean; index: number } | null = null;
  private placeWaits = false;

  private readonly reposition = (): void => {
    if (this.open && this.shown) {
      this.place();
    }
  };

  private readonly escape = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !this.open || event.defaultPrevented) {
      return;
    }
    event.preventDefault();
    this.skipFor('escape');
  };

  connectedCallback(): void {
    document.addEventListener('keydown', this.escape);
    window.addEventListener('resize', this.reposition);
    window.addEventListener('scroll', this.reposition, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener('keydown', this.escape);
    window.removeEventListener('resize', this.reposition);
    window.removeEventListener('scroll', this.reposition, true);
  }

  componentWillRender(): void {
    applyDefaults<CfOnboardingTour>(this, DEFAULTS);
  }

  componentDidRender(): void {
    if (this.placeWaits) {
      this.placeWaits = false;
      this.finishStep();
    }
    const before = this.seen;
    this.seen = { open: this.open, index: this.index };
    if (before && before.open === this.open && before.index === this.index) {
      return;
    }
    if (this.open && this.step()) {
      this.showStep();
    } else if (!this.open && this.shown) {
      this.hideTour();
    }
  }

  private step(): TourStep | undefined {
    return this.steps[this.index];
  }

  private panel(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-onboarding-tour__panel') ?? null;
  }

  /** Starts the tour at a step. The previously focused element gets focus back when the tour ends. */
  @Method()
  async start(index = 0): Promise<void> {
    if (!this.steps.length) {
      return;
    }
    this.previous = -1;
    this.index = Math.min(Math.max(index, 0), this.steps.length - 1);
    this.open = true;
  }

  /** Shows the next step, or finishes the tour on the last step. */
  @Method()
  async next(): Promise<void> {
    this.goNext();
  }

  /** Shows the previous step. */
  @Method()
  async back(): Promise<void> {
    this.goBack();
  }

  /** Shows the step at a position, counted from 0. */
  @Method()
  async goTo(index: number): Promise<void> {
    this.previous = this.index;
    this.index = index;
  }

  /** Ends the tour as completed and sends `cf-complete`. */
  @Method()
  async finish(): Promise<void> {
    this.finishTour();
  }

  /** Ends the tour early and sends `cf-skip`. `reason` is `button` or `escape`. */
  @Method()
  async skip(reason = 'button'): Promise<void> {
    this.skipFor(reason);
  }

  /** Ends the tour without sending an event. */
  @Method()
  async end(): Promise<void> {
    this.open = false;
  }

  private goNext(): void {
    if (this.index >= this.steps.length - 1) {
      this.finishTour();
    } else {
      this.previous = this.index;
      this.index += 1;
    }
  }

  private goBack(): void {
    if (this.index <= 0) {
      return;
    }
    this.previous = this.index;
    this.index -= 1;
  }

  private finishTour(): void {
    this.open = false;
    this.cfComplete.emit({ count: this.steps.length });
  }

  private skipFor(reason: string): void {
    const index = this.index;
    this.open = false;
    this.cfSkip.emit({ reason, index });
  }

  // Resolves the step's target in the page. A missing or hidden target gives null and the step is centered.
  private resolveTarget(step: TourStep | undefined): Element | null {
    const target = step?.target;
    let element: Element | null = null;
    if (target instanceof globalThis.Element) {
      element = target;
    } else if (typeof target === 'string' && target) {
      const root = this.host.getRootNode();
      const inRoot = root instanceof Document || root instanceof ShadowRoot ? root.querySelector(target) : null;
      element = inRoot ?? document.querySelector(target);
    }
    if (!element || (element.checkVisibility && !element.checkVisibility())) {
      return null;
    }
    return element;
  }

  // The panel is placed after the render that follows a change of `_centered`, so it is measured as it is drawn.
  private showStep(): void {
    if (!this.shown) {
      this.returnTo = deepActiveElement();
    }
    this.shown = true;
    this.targetElement = this.resolveTarget(this.step());
    const centered = !this.targetElement;
    if (this._centered === centered) {
      this.finishStep();
      return;
    }
    this.placeWaits = true;
    this._centered = centered;
  }

  private finishStep(): void {
    this.targetElement?.scrollIntoView({ block: 'center', inline: 'nearest' });
    this.place();
    this.panel()?.focus({ preventScroll: true });
    this.cfStepChange.emit({ index: this.index, previousIndex: this.previous, count: this.steps.length, step: this.step() });
  }

  private hideTour(): void {
    this.shown = false;
    this.targetElement = null;
    this.previous = -1;
    const returnTo = this.returnTo;
    this.returnTo = null;
    if (returnTo?.isConnected && returnTo instanceof HTMLElement) {
      returnTo.focus({ preventScroll: true });
    }
  }

  // The room on each side of the target, inside the edges of the layer.
  private roomAround(box: Box, { edge, gap, rtl, width, height }: Metrics): Record<string, number> {
    return {
      bottom: height - box.bottom - gap - edge,
      top: box.top - gap - edge,
      end: rtl ? box.left - gap - edge : width - box.right - gap - edge,
      start: rtl ? width - box.right - gap - edge : box.left - gap - edge,
    };
  }

  // The first side with room: the step's placement, the opposite side, then below and above.
  private chooseSide(room: Record<string, number>, w: number, panelHeight: number): string {
    const preferred = this.step()?.placement ?? 'bottom';
    const order = [preferred, OPPOSITE[preferred] ?? 'top', 'bottom', 'top'];
    const fits = (side: string): boolean =>
      side === 'bottom' || side === 'top' ? (room[side] ?? -Infinity) >= panelHeight : (room[side] ?? -Infinity) >= w;
    return order.find(fits) ?? ((room['bottom'] ?? 0) >= (room['top'] ?? 0) ? 'bottom' : 'top');
  }

  // Draws the ring over the target and puts the panel on the first side with room. The panel is then kept inside the layer. Every place is
  // measured from the corner of the layer: that is the corner of the window, or of a part of the page that holds what is fixed inside it.
  private place(): void {
    const panel = this.panel();
    const ring = this.host.shadowRoot?.querySelector<HTMLElement>('.cf-onboarding-tour__ring');
    const wrapper = this.host.shadowRoot?.querySelector('.cf-onboarding-tour');
    if (!panel || !ring || !wrapper) {
      return;
    }
    const style = getComputedStyle(wrapper);
    const frame = wrapper.getBoundingClientRect();
    const metrics: Metrics = {
      edge: toPixels(style.getPropertyValue('--_edge')),
      gap: toPixels(style.getPropertyValue('--_gap')),
      rtl: style.direction === 'rtl',
      width: frame.width,
      height: frame.height,
    };
    panel.style.setProperty('--_max-inline', `${metrics.width - 2 * metrics.edge}px`);
    panel.style.setProperty('--_max-block', `${metrics.height - 2 * metrics.edge}px`);
    const target = this.targetElement;
    if (!target) {
      return;
    }
    const box = within(frame, target.getBoundingClientRect());
    ring.style.setProperty('--_ring-top', `${box.top}px`);
    ring.style.setProperty('--_ring-left', `${box.left}px`);
    ring.style.setProperty('--_ring-width', `${box.width}px`);
    ring.style.setProperty('--_ring-height', `${box.height}px`);
    ring.style.setProperty('--_ring-radius', getComputedStyle(target).borderRadius || '0px');
    this.positionPanel(panel, box, metrics);
  }

  private positionPanel(panel: HTMLElement, box: Box, metrics: Metrics): void {
    const { edge, gap, rtl, width, height } = metrics;
    const w = panel.offsetWidth;
    const panelHeight = panel.offsetHeight;
    const side = this.chooseSide(this.roomAround(box, metrics), w, panelHeight);
    const clamp = (value: number, size: number, limit: number): number => Math.min(Math.max(value, edge), Math.max(edge, limit - edge - size));
    let top: number;
    let left: number;
    if (side === 'bottom' || side === 'top') {
      left = clamp(box.left + (box.width - w) / 2, w, width);
      top = clamp(side === 'bottom' ? box.bottom + gap : box.top - gap - panelHeight, panelHeight, height);
    } else {
      top = clamp(box.top + (box.height - panelHeight) / 2, panelHeight, height);
      const toRight = (side === 'end') !== rtl;
      left = clamp(toRight ? box.right + gap : box.left - gap - w, w, width);
    }
    panel.style.setProperty('--_top', `${Math.round(top)}px`);
    panel.style.setProperty('--_left', `${Math.round(left)}px`);
  }

  private readonly handleSkip = (): void => this.skipFor('button');
  private readonly handleBack = (): void => this.goBack();
  private readonly handleNext = (): void => this.goNext();

  render() {
    const step = this.step();
    if (!this.open || !step) {
      return null;
    }
    const count = this.steps.length;
    const last = this.index === count - 1;
    return (
      <div class="cf-onboarding-tour">
        <div part="ring" class="cf-onboarding-tour__ring" aria-hidden="true" hidden={this._centered}></div>
        <div
          part="panel"
          class={{ 'cf-onboarding-tour__panel': true, 'cf-onboarding-tour__panel--centered': this._centered }}
          role="dialog"
          tabindex="-1"
          aria-labelledby={`${this.uid}-heading`}
          aria-describedby={`${this.uid}-body`}
        >
          <p part="count" class="cf-onboarding-tour__count" aria-live="polite">
            {textOf(this.host, 'stepOf', { step: this.index + 1, count })}
          </p>
          <h2 part="heading" class="cf-onboarding-tour__heading" id={`${this.uid}-heading`}>
            {step.heading}
          </h2>
          <p part="body" class="cf-onboarding-tour__body" id={`${this.uid}-body`}>
            {step.body}
          </p>
          <div part="actions" class="cf-onboarding-tour__actions">
            <button part="skip" type="button" class="cf-button cf-button--tertiary cf-button--sm cf-onboarding-tour__skip" onClick={this.handleSkip}>
              {textOf(this.host, 'skipTour')}
            </button>
            {this.index > 0 ? (
              <button part="back" type="button" class="cf-button cf-button--secondary cf-button--sm" onClick={this.handleBack}>
                {textOf(this.host, 'back')}
              </button>
            ) : null}
            <button part="next" type="button" class="cf-button cf-button--primary cf-button--sm" onClick={this.handleNext}>
              {textOf(this.host, last ? 'done' : 'next')}
            </button>
          </div>
        </div>
      </div>
    );
  }
}
