// Two panes with a handle between them that the user moves.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { SplitHandle } from '../../../shared/split-handle/split-handle';

/**
 * Two panes that share a space, and a handle that the user moves to give one of them more of it: with a mouse, a finger, or the
 * keyboard. Each pane scrolls by itself. Panes side by side come one under the other, without the handle, where the element is
 * narrower than 480 pixels. Three or more panes are a splitter inside a pane of another one.
 *
 * @slot start - The first pane: at the left in a left to right language, or at the top.
 * @slot end - The second pane.
 * @fires cf-resize - The user moved the handle. The detail holds `size`, in percent.
 * @part base - The space that the panes share.
 * @part start - The first pane.
 * @part divider - The handle.
 * @part end - The second pane.
 */
@Component({
  tag: 'cf-splitter',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/split-handle/split-handle.css', 'splitter.css', 'splitter.host.css'],
  shadow: true,
})
export class CfSplitter {
  @Element() host!: HTMLElement;

  /** The user moved the handle. The detail holds `size`, in percent. */
  @Event({ eventName: 'cf-resize', bubbles: true, composed: true, cancelable: false }) cfResize!: EventEmitter<{ size: number }>;

  /** Where the panes are: side by side (horizontal), or one above the other (vertical). */
  @Prop({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  /** The part of the space that the first pane takes, in percent. */
  @Prop({ mutable: true }) size = 50;
  /** The least that the user can give the first pane, in percent. */
  @Prop() min = 20;
  /** The most that the user can give the first pane, in percent. */
  @Prop() max = 80;
  /** What the handle resizes, for screen readers, such as "Resize the list". Without it, the text `resizePanel` of the language of the page: "Resize panel" in English. */
  @Prop() label?: string;

  @State() isHeld = false;

  private readonly handle = new SplitHandle(
    {
      host: () => this.host,
      box: () => this.host.shadowRoot?.querySelector<HTMLElement>('[part="base"]') ?? null,
      size: () => ({ now: this.within(this.size), least: this.min, greatest: this.max }),
      resize: (size) => this.resize(size),
      isStacked: () => this.orientation === 'vertical',
      sized: 'start',
      changed: (isDragging) => {
        this.isHeld = isDragging;
      },
    },
    50,
  );

  private within(size: number): number {
    return Math.min(this.max, Math.max(this.min, size));
  }

  private resize(size: number): void {
    const next = this.within(size);
    if (next !== this.size) {
      this.size = next;
      this.cfResize.emit({ size: next });
    }
  }

  render(): VNode {
    const size = this.within(this.size);
    return (
      <div
        part="base"
        class={{ 'cf-splitter': true, [`cf-splitter--${this.orientation}`]: true, 'cf-splitter--held': this.isHeld }}
        style={{ '--_start': `${size}fr`, '--_end': `${100 - size}fr` }}
      >
        <div part="start" id="start" class="cf-splitter__pane">
          <slot name="start"></slot>
        </div>
        {this.handle.render({ label: this.label, controls: 'start' })}
        <div part="end" class="cf-splitter__pane">
          <slot name="end"></slot>
        </div>
      </div>
    );
  }
}
