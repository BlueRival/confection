// The handle between two panes that the user moves: with a mouse, a finger, or the keys of the Window Splitter pattern of WAI-ARIA.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { textOf } from '../language/language';

/** Two panes with a handle between them. The size is the percent of the whole that one of them takes. */
export interface Split {
  /** The component. A function, because a server gives a component its element only after it is made. */
  host(): HTMLElement;
  /** The box that the two panes share. */
  box(): HTMLElement | null;
  /** The size now, and the least and the greatest that the handle can give. */
  size(): { readonly now: number; readonly least: number; readonly greatest: number };
  /** Takes a size that the user asks for, which can be outside of the least and the greatest. */
  resize(size: number): void;
  /** Whether one pane is above the other. */
  isStacked(): boolean;
  /** Which of the two panes has the size. */
  readonly sized: 'start' | 'end';
  /** Something on the screen changed: the handle is held, or let go. */
  changed(isDragging: boolean): void;
}

/** What the handle is called, and the id of the pane that has the size. */
export interface HandleNames {
  readonly label?: string;
  readonly controls: string;
}

// Reads a spacing token as pixels, so that a step of the keyboard is as wide as the token.
const tokenPx = (element: Element, name: string): number => {
  const raw = getComputedStyle(element).getPropertyValue(name).trim();
  const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  return raw.endsWith('rem') ? Number.parseFloat(raw) * root : Number.parseFloat(raw);
};

export class SplitHandle {
  private readonly split: Split;
  private isDragging = false;
  // The size before Enter made the pane small.
  private last: number;

  constructor(split: Split, last: number) {
    this.split = split;
    this.last = last;
  }

  private isRtl(): boolean {
    return getComputedStyle(this.split.host()).direction === 'rtl';
  }

  private hold(isDragging: boolean): void {
    this.isDragging = isDragging;
    this.split.changed(isDragging);
  }

  private readonly handleDown = (event: PointerEvent): void => {
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    this.hold(true);
  };

  private readonly handleMove = (event: PointerEvent): void => {
    const box = this.isDragging ? this.split.box()?.getBoundingClientRect() : undefined;
    if (!box) {
      return;
    }
    const across = (event.clientX - box.left) / box.width;
    const before = this.split.isStacked() ? (event.clientY - box.top) / box.height : this.isRtl() ? 1 - across : across;
    this.split.resize((this.split.sized === 'start' ? before : 1 - before) * 100);
  };

  private readonly handleUp = (): void => {
    this.hold(false);
  };

  // Enter, or a double click, makes the pane as small as it can be, and then as large as it was.
  private readonly toggleSmallest = (): void => {
    const { now, least } = this.split.size();
    if (now === least) {
      this.split.resize(this.last);
      return;
    }
    this.last = now;
    this.split.resize(least);
  };

  // How far an arrow key moves the size: one step, or nothing for any other key.
  private stepOf(key: string): number {
    const isStacked = this.split.isStacked();
    const [on, back] = isStacked ? ['ArrowDown', 'ArrowUp'] : this.isRtl() ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft'];
    const box = this.split.box()?.getBoundingClientRect();
    if (!box || (key !== on && key !== back)) {
      return 0;
    }
    const step = (tokenPx(this.split.host(), '--cf-space-200') / (isStacked ? box.height : box.width)) * 100;
    return (key === on) === (this.split.sized === 'start') ? step : -step;
  }

  private readonly handleKey = (event: KeyboardEvent): void => {
    const { now, least, greatest } = this.split.size();
    const step = this.stepOf(event.key);
    if (step !== 0) {
      this.split.resize(now + step);
    } else if (event.key === 'Home') {
      this.split.resize(least);
    } else if (event.key === 'End') {
      this.split.resize(greatest);
    } else if (event.key === 'Enter') {
      this.toggleSmallest();
    } else {
      return;
    }
    event.preventDefault();
  };

  render({ label, controls }: HandleNames): VNode {
    const host = this.split.host();
    const { now, least, greatest } = this.split.size();
    const size = Math.round(now);
    return (
      <div
        part="divider"
        class={{ 'cf-split-handle': true, 'cf-split-handle--held': this.isDragging }}
        role="separator"
        tabindex="0"
        aria-label={label || textOf(host, 'resizePanel')}
        aria-orientation={this.split.isStacked() ? 'horizontal' : 'vertical'}
        aria-controls={controls}
        aria-valuenow={size}
        aria-valuemin={least}
        aria-valuemax={greatest}
        aria-valuetext={textOf(host, 'panelPercent', { size })}
        onDblClick={this.toggleSmallest}
        onKeyDown={this.handleKey}
        onPointerDown={this.handleDown}
        onPointerMove={this.handleMove}
        onPointerUp={this.handleUp}
        onPointerCancel={this.handleUp}
      ></div>
    );
  }
}
