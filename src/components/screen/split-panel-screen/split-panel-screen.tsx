// Implements layouts/split-panel-screen/spec.md, spec version 0.2.0. Renders the css-elements split panel screen inside its shadow root.
import { Component, Element, Event, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { DEFAULT, MAX, MIN, clamp, openerOf, tokenPx } from './split-panel-screen.helpers';
import { textOf } from '../../../shared/language/language';

/**
 * A split panel screen shows a panel beside the main content, so a reader works in the main content while the panel
 * stays in view. The main content is the content between the tags, normally a table. The panel body is the content of
 * the `panel` slot, and the panel title is the `panel-heading` attribute. The reader resizes the panel with the divider,
 * by dragging it or with the keyboard, between 20 and 50 percent of the width. Below the wide range the panel replaces
 * the main content, and a back button returns to it. The consumer opens the panel by setting `open` and `panel-heading`
 * when the reader chooses a record, and puts `aria-expanded` on the control that opened it. When the panel closes,
 * focus returns to the control the reader last used in the main content.
 *
 * @slot - The main content, normally a table of records.
 * @slot panel - The body of the panel. Not drawn while `loading` is set.
 * @fires cf-close - The reader closed the panel, with the close button, the back button, or Escape.
 * @fires cf-resize - The panel size changed. The detail holds `size`, in percent.
 * @part base - The screen.
 * @part body - The grid that holds the main content, the divider, and the panel.
 * @part main - The region of the main content.
 * @part divider - The separator the reader moves to resize the panel.
 * @part panel - The panel, a complementary landmark named by its title.
 * @part panel-header - The header of the panel.
 * @part back - The button that returns from the panel to the main content below the wide range.
 * @part title - The title of the panel, which takes focus when the panel opens.
 * @part close-button - The button that closes the panel from the wide range up.
 * @part panel-body - The region of the panel body.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-split-panel-screen',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'split-panel-screen.css', 'split-panel-screen.host.css'],
  shadow: true,
})
export class CfSplitPanelScreen {
  @Element() host!: HTMLElement;

  /** The reader closed the panel, with the close button, the back button, or Escape. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<void>;
  /** The panel size changed. The detail holds `size`, in percent. */
  @Event({ eventName: 'cf-resize', bubbles: true, composed: true, cancelable: false }) cfResize!: EventEmitter<{ size: number }>;

  /** Where the panel sits at the wide range: side or bottom. */
  @Prop({ reflect: true }) variant: 'side' | 'bottom' = 'side';
  /** Whether the panel is shown. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The size of the panel, as a percent of the layout. */
  @Prop({ mutable: true }) size = DEFAULT;
  /** Shows that content is loading. */
  @Prop({ reflect: true, mutable: true }) loading = false;
  /** The title of the panel. */
  @Prop() panelHeading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The text of the button that closes the panel. Without it, the text `closePanel` of the language of the page: "Close panel" in English. */
  @Prop() closeLabel?: string;
  /** The text of the link that goes back. Without it, the text `back` of the language of the page: "Back" in English. */
  @Prop() backLabel?: string;
  /** What is loading in the panel, as a message for screen readers. Without it, the text `loadingPanel` of the language of the page: "Loading the panel" in English. */
  @Prop() loadingLabel?: string;
  /** The accessible name of the layout. */
  @Prop() label = '';
  /** A message announced to screen readers politely, such as "Showing the details of the project". */
  @Prop() status = '';

  @State() dragging = false;

  private lastSize = DEFAULT;
  private opener: HTMLElement | SVGElement | null = null;
  // True when the panel has just opened: focus moves to its title after the draw.
  private opened = false;
  // Set when the panel has just closed: the control that gets focus back after the draw.
  private returnTo: HTMLElement | SVGElement | null = null;

  @Watch('open')
  openChanged(next: boolean, previous: boolean): void {
    if (next && previous === false) {
      this.opened = true;
    }
  }

  componentDidRender(): void {
    // The panel size is a custom property that the styles read, as a percent of the body.
    this.body()?.style.setProperty('--_panel-size', `${this.size}%`);
    // Opening the panel moves focus to its title.
    if (this.opened) {
      this.opened = false;
      this.focusTitle();
    }
    // Closing the panel gives focus back to the control that opened it, once the main content is drawn again.
    const opener = this.returnTo;
    this.returnTo = null;
    if (opener?.isConnected) {
      opener.focus();
    }
  }

  private get horizontal(): boolean {
    return this.variant === 'bottom';
  }

  private body(): HTMLElement | null {
    const body = this.host.shadowRoot?.querySelector('.cf-split-panel-screen__body');
    return body instanceof HTMLElement ? body : null;
  }

  // The panel replaces the main content below the wide range, so the main content is not displayed.
  private narrow(): boolean {
    const main = this.host.shadowRoot?.querySelector('.cf-split-panel-screen__main');
    return main ? getComputedStyle(main).display === 'none' : false;
  }

  private focusTitle(): void {
    const title = this.host.shadowRoot?.querySelector('[part="title"]');
    if (title instanceof HTMLElement) {
      title.focus();
    }
  }

  // The control the reader used last in the main content gets focus back when the panel closes.
  private readonly handleRemember = (event: Event): void => {
    this.opener = openerOf(event);
  };

  private readonly handleClose = (): void => {
    this.open = false;
    this.loading = false;
    this.cfClose.emit();
    this.returnTo = this.opener;
  };

  private setSize(size: number): void {
    const next = clamp(size);
    if (next === this.size) {
      return;
    }
    this.size = next;
    this.cfResize.emit({ size: next });
  }

  private readonly handlePointerDown = (event: PointerEvent): void => {
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    this.dragging = true;
  };

  private readonly handlePointerMove = (event: PointerEvent): void => {
    const body = this.body();
    if (!this.dragging || !body) {
      return;
    }
    const rect = body.getBoundingClientRect();
    const rtl = getComputedStyle(this.host).direction === 'rtl';
    const horizontalShare = (rect.bottom - event.clientY) / rect.height;
    const sideShare = rtl ? (event.clientX - rect.left) / rect.width : (rect.right - event.clientX) / rect.width;
    this.setSize((this.horizontal ? horizontalShare : sideShare) * 100);
  };

  private readonly handlePointerUp = (): void => {
    this.dragging = false;
  };

  // Enter moves the panel to its smallest size, and back to the size it had.
  private toggleSmallest(): void {
    if (this.size === MIN) {
      this.setSize(this.lastSize);
      return;
    }
    this.lastSize = this.size;
    this.setSize(MIN);
  }

  private readonly handleDividerKey = (event: KeyboardEvent): void => {
    const rtl = getComputedStyle(this.host).direction === 'rtl';
    const box = this.body()?.getBoundingClientRect();
    const step = box ? (tokenPx(this.host, '--cf-space-200') / (this.horizontal ? box.height : box.width)) * 100 : 0;
    const grow = this.horizontal ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
    const shrink = this.horizontal ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
    if (event.key === grow) {
      this.setSize(this.size + step);
    } else if (event.key === shrink) {
      this.setSize(this.size - step);
    } else if (event.key === 'Home') {
      this.setSize(MIN);
    } else if (event.key === 'End') {
      this.setSize(MAX);
    } else if (event.key === 'Enter') {
      this.toggleSmallest();
    } else {
      return;
    }
    event.preventDefault();
  };

  // Escape in the panel closes it when the panel replaces the main content.
  private readonly handlePanelKey = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.narrow()) {
      event.preventDefault();
      this.handleClose();
    }
  };

  private renderDivider(size: number): VNode {
    return (
      <div
        part="divider"
        class="cf-split-panel-screen__divider"
        role="separator"
        tabindex="0"
        aria-label={textOf(this.host, 'resizePanel')}
        aria-orientation={this.horizontal ? 'horizontal' : 'vertical'}
        aria-controls="panel"
        aria-valuenow={size}
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuetext={textOf(this.host, 'panelPercent', { size })}
        onKeyDown={this.handleDividerKey}
        onPointerDown={this.handlePointerDown}
        onPointerMove={this.handlePointerMove}
        onPointerUp={this.handlePointerUp}
        onPointerCancel={this.handlePointerUp}
      ></div>
    );
  }

  private renderPanel(): VNode {
    const Title = headingTag(this.headingLevel, 2);
    return (
      <aside part="panel" class="cf-split-panel-screen__panel" id="panel" aria-labelledby="title" onKeyDown={this.handlePanelKey}>
        <div part="panel-header" class="cf-split-panel-screen__panel-header">
          <button part="back" class="cf-split-panel-screen__back" type="button" onClick={this.handleClose}>
            <Icon name="arrow-left" class="cf-split-panel-screen__back-icon" />
            {this.backLabel ?? textOf(this.host, 'back')}
          </button>
          <Title part="title" class="cf-split-panel-screen__title" id="title" tabindex="-1">
            {this.panelHeading}
          </Title>
          <cf-button
            part="close-button"
            class="cf-split-panel-screen__close-button"
            variant="tertiary"
            size="sm"
            iconStart="close"
            onClick={this.handleClose}
          >
            {this.closeLabel ?? textOf(this.host, 'closePanel')}
          </cf-button>
        </div>
        <div part="panel-body" class="cf-split-panel-screen__panel-body">
          {this.loading ? (
            <cf-skeleton-loader loading preset="text" label={this.loadingLabel ?? textOf(this.host, 'loadingPanel')}></cf-skeleton-loader>
          ) : (
            <slot name="panel"></slot>
          )}
        </div>
      </aside>
    );
  }

  render(): VNode {
    const size = Math.round(this.size);
    return (
      <section
        part="base"
        class="cf-split-panel-screen"
        data-panel={this.open ? 'open' : 'closed'}
        data-variant={this.variant}
        data-dragging={this.dragging ? '' : undefined}
        aria-label={this.label || undefined}
      >
        <div part="body" class="cf-split-panel-screen__body">
          <div part="main" class="cf-split-panel-screen__main" onClick={this.handleRemember}>
            <slot></slot>
          </div>
          {this.renderDivider(size)}
          {this.renderPanel()}
        </div>
        <p class="cf-visually-hidden-text" role="status">
          {this.status}
        </p>
      </section>
    );
  }
}
