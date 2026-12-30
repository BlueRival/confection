// Buttons that stay in reach in a corner of the window, or of one element, while the page scrolls.
import { Component, Element, Listen, Prop, State, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { placementWatch } from '../../../shared/placement-watch';
import { holdPlace, isAbove } from './floating-button-group.helpers';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';
import { CfInteractive } from '../../../shared/interactive';

/**
 * One button or a few that float above the page in a corner. Put `cf-button` inside it, or one `cf-button-group` for buttons that are joined.
 *
 * The group stays in a corner of the window while the page scrolls. Place it last in the page for a bottom corner, where it takes its own room at the end, so it
 * never hides the last lines. Place it first for a top corner. In a part of the page that scrolls on its own, it stays in a corner of that part. With
 * `anchor="parent"` it is in a corner of the element that it is in, such as a map or a picture.
 *
 * With `collapsible` one button shows the others and hides them again, so several actions take the room of one.
 *
 * @slot - The buttons.
 * @part group - The element that holds everything.
 * @part toggle - The button that shows the others, with `collapsible`.
 * @part buttons - The element that holds your buttons.
 * @part icon - The icon of the button that shows the others.
 */
@Component({
  tag: 'cf-floating-button-group',
  styleUrls: ['../../../shared/shadow-base.css', '../button/button.css', 'floating-button-group.css', 'floating-button-group.host.css'],
  shadow: true,
})
export class CfFloatingButtonGroup extends CfInteractive {
  @Element() host!: HTMLElement;

  /** What the buttons are for: the accessible name of the group. With `collapsible` it is the name and the tooltip of the button that shows the others. */
  @Prop() label = '';
  /** The direction of the buttons: horizontal or vertical. */
  @Prop({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'vertical';
  /** The corner that the group is in. */
  @Prop({ reflect: true }) placement: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' = 'bottom-end';
  /** What the corner belongs to: the window, or the parent of the group. */
  @Prop({ reflect: true }) anchor: 'window' | 'parent' = 'window';
  /** Shows the buttons only after a press on a button that the group adds. */
  @Prop({ reflect: true }) collapsible = false;
  /** Whether the buttons of a collapsible group are shown. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The icon of the button that shows the others. */
  @Prop() icon: IconName = 'plus';

  @State() private above = true;

  private warned = false;
  private releasePlace: (() => void) | null = null;
  private watched = false;
  private readonly sizes = placementWatch(() => this.place());

  private stopPresses?: () => void;

  private readonly outsidePointer = (path: PressPath): void => {
    if (!path.includes(this.host)) {
      this.open = false;
    }
  };

  connectedCallback(): void {
    this.stopPresses = watchPresses(this.outsidePointer);
    this.holdParent();
    this.watchPlace();
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    this.release();
    this.sizes.stop();
  }

  componentWillRender(): void {
    // Until their place is measured, the buttons are on the side of the middle, so they do not jump there.
    if (!this.open) {
      this.above = this.fromBottom();
    }
    if (this.label || !this.collapsible || this.warned) {
      return;
    }
    this.warned = true;
    console.warn('cf-floating-button-group needs a label when it is collapsible: it is the accessible name of its button.', this.host);
  }

  componentDidRender(): void {
    this.holdParent();
    if (this.open !== this.watched) {
      this.watched = this.open;
      this.watchPlace();
    }
    this.place();
  }

  private buttons(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('#buttons') ?? null;
  }

  // The buttons may get their size after the group has opened: their labels, their styles or the font arrive later.
  private watchPlace(): void {
    if (this.open) {
      this.sizes.start([this.toggle(), this.buttons()].filter((part) => part !== null));
    } else {
      this.sizes.stop();
    }
  }

  private place(): void {
    const [toggle, buttons] = [this.toggle(), this.buttons()];
    if (this.open && toggle && buttons) {
      this.above = isAbove(this.fromBottom(), toggle.getBoundingClientRect(), buttons.getBoundingClientRect().height);
    }
  }

  private fromBottom(): boolean {
    return this.placement.startsWith('bottom');
  }

  private holdParent(): void {
    if (this.anchor !== 'parent') {
      this.release();
    } else if (!this.releasePlace && this.host.parentElement) {
      this.releasePlace = holdPlace(this.host.parentElement);
    }
  }

  private release(): void {
    this.releasePlace?.();
    this.releasePlace = null;
  }

  private toggle(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('#toggle') ?? null;
  }

  // The focus goes back to the button of the group, unless the page has moved it elsewhere, such as into a dialog. Safari gives a pressed button no focus, so
  // there it is on the body.
  private close(): void {
    const { activeElement, body } = document;
    if (activeElement === body || this.host.contains(activeElement)) {
      this.toggle()?.focus();
    }
    this.open = false;
  }

  private readonly handleToggle = (): void => {
    this.open = !this.open;
  };

  @Listen('keydown')
  handleKeydown(event: KeyboardEvent): void {
    if (this.collapsible && this.open && event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  }

  // A press on a button is a choice. A press on the space between two buttons is not.
  private readonly handleChoice = (event: MouseEvent): void => {
    if (this.collapsible && event.target !== event.currentTarget) {
      this.close();
    }
  };

  @Listen('focusout')
  handleFocusout(event: FocusEvent): void {
    const next = event.relatedTarget;
    if (next instanceof Node && !this.host.contains(next)) {
      this.open = false;
    }
  }

  private renderToggle() {
    return (
      <cf-tooltip text={this.label} placement={this.fromBottom() ? 'top' : 'bottom'} decorative disabled={this.open}>
        <button
          part="toggle"
          id="toggle"
          type="button"
          class="cf-button cf-button--primary cf-button--lg cf-button--icon-only cf-floating-button-group__toggle"
          aria-label={this.label || undefined}
          aria-expanded={this.open ? 'true' : 'false'}
          aria-controls="buttons"
          onClick={this.handleToggle}
        >
          <Icon name={this.open ? 'close' : this.icon} class="cf-button__icon" />
        </button>
      </cf-tooltip>
    );
  }

  render() {
    return (
      <div part="group" class={{ 'cf-floating-button-group': true, 'cf-floating-button-group--above': this.above }}>
        {this.collapsible ? this.renderToggle() : null}
        <div
          part="buttons"
          id="buttons"
          class="cf-floating-button-group__buttons"
          role="group"
          aria-label={this.label || undefined}
          hidden={this.collapsible && !this.open}
          onClick={this.handleChoice}
        >
          <slot></slot>
        </div>
      </div>
    );
  }
}
