// Shows one item large over the page, alone or as one of a set.
import { Component, Element, Event, Method, Prop, State, Watch, forceUpdate, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';
import { mutationObserver } from '../../../shared/observers';
import { nameSlots } from '../../../shared/slots';
import { ZOOMS, isPicture, keepMiddle, nameOf, placeOf, pressedOf, quiet, swipeOf, zoomFrom } from './lightbox.helpers';

/** A button of the bar under the item. */
interface BarButton {
  readonly part: string;
  readonly text: string;
  readonly icon: IconName;
  readonly off: boolean;
  readonly press: () => void;
}

/**
 * A lightbox opens anything of a page large over it: a picture, a video, a map, a chart. Each element between its tags is one item, and none of them shows
 * until the lightbox opens. With more than one item, buttons, the arrow keys and a swipe go to the one before and after. A picture can be made larger.
 *
 * @slot - The items, one element for each. `data-caption` on an item is the line under it.
 * @fires cf-item-change - When another item shows, and when the lightbox closes. `detail.current` is the position of the item, counted from 1, or 0 when it is closed.
 * @part dialog - The modal dialog.
 * @part base - The region with the item and the bar. It fills the screen in full screen.
 * @part stage - The box around the item. It scrolls when the item is larger.
 * @part bar - The row under the item.
 * @part caption - The line about the item.
 * @part previous-button - The button that goes to the item before.
 * @part next-button - The button that goes to the item after.
 * @part zoom-out-button - The button that makes a picture smaller.
 * @part zoom-in-button - The button that makes a picture larger.
 * @part full-screen-button - The button that fills the screen, and leaves full screen again.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-lightbox',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'lightbox.css',
    'lightbox.host.css',
  ],
  shadow: true,
})
export class CfLightbox {
  @Element() host!: HTMLElement;

  /** The position of the item that shows, counted from 1. 0 closes the lightbox. */
  @Prop({ reflect: true, mutable: true }) current = 0;
  /** What the items are about. It is the heading of the window, in front of the position. */
  @Prop() label = '';
  /** A CSS selector of the elements of the page that open the lightbox: a press on the first one opens the first item, and so on. */
  @Prop() trigger = '';

  @State() zoom = 1;
  @State() isFull = false;
  /** What a screen reader says after a move to another item. Empty until then, because opening the dialog reads its heading. */
  @State() said = '';
  /** When another item shows, and when the lightbox closes. */
  @Event({ eventName: 'cf-item-change', bubbles: true, composed: true, cancelable: false }) cfItemChange!: EventEmitter<{ current: number }>;

  private base: HTMLElement | undefined;
  private stage: HTMLElement | undefined;
  private grown = 1;
  private from: { readonly x: number; readonly y: number } | null = null;
  private readonly changes = mutationObserver(() => forceUpdate(this.host));

  connectedCallback(): void {
    this.changes.observe(this.host, { childList: true, attributes: true, subtree: true, attributeFilter: ['data-caption', 'alt'] });
    document.addEventListener('click', this.handleTrigger);
  }

  disconnectedCallback(): void {
    this.changes.disconnect();
    document.removeEventListener('click', this.handleTrigger);
  }

  @Watch('current')
  leave(_next: number, before: number): void {
    this.zoom = 1;
    this.grown = 1;
    quiet(this.items()[before - 1]);
  }

  // The part of the picture in the middle of the stage stays there when the picture becomes larger or smaller.
  componentDidRender(): void {
    if (this.stage && this.grown !== 1) {
      const { scrollLeft, scrollTop, clientWidth, clientHeight } = this.stage;
      this.stage.scrollTo({
        left: keepMiddle(scrollLeft, clientWidth, this.grown),
        top: keepMiddle(scrollTop, clientHeight, this.grown),
        behavior: 'instant',
      });
      this.grown = 1;
    }
  }

  /** Opens the lightbox with the item at a position, counted from 1. */
  @Method()
  async show(position = 1): Promise<void> {
    this.change(position);
  }

  /** Closes the lightbox. */
  @Method()
  async close(): Promise<void> {
    this.change(0);
  }

  private items(): readonly Element[] {
    return [...this.host.children];
  }

  private item(): Element | undefined {
    return this.items()[this.current - 1];
  }

  private change(current: number): void {
    if (current === this.current) {
      return;
    }
    this.current = current;
    this.cfItemChange.emit({ current });
  }

  private goTo(wanted: number): void {
    const next = Math.min(Math.max(wanted, 1), this.items().length);
    if (next === this.current) {
      return;
    }
    this.change(next);
    this.said = [this.position(), nameOf(this.item())].filter(Boolean).join(': ');
  }

  private position(): string {
    const items = this.items();
    const place = { first: this.current, current: this.current, count: items.length };
    return textOf(this.host, items.every(isPicture) ? 'pictureOf' : 'positionOf', place);
  }

  private heading(): string {
    const name = this.label || nameOf(this.item());
    if (this.items().length === 1) {
      return name || this.position();
    }
    return this.label ? `${this.label}: ${this.position()}` : this.position();
  }

  private zoomTo(zoom: number): void {
    if (isPicture(this.item()) && zoom !== this.zoom) {
      this.grown = zoom / this.zoom;
      this.zoom = zoom;
    }
  }

  // A press with a key for a new tab or window belongs to the browser.
  private readonly handleTrigger = (event: MouseEvent): void => {
    const isPlain = !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey;
    const pressed = this.trigger && isPlain ? pressedOf(event, this.trigger) : undefined;
    if (pressed) {
      event.preventDefault();
      // Safari does not focus a button that is clicked, and the focus comes back to what has it now.
      pressed.focus({ preventScroll: true });
      this.change(placeOf(pressed, this.trigger));
    }
  };

  // The events of the dialog stay inside: the page hears of both from cf-item-change.
  private readonly handleOpen = (event: Event): void => event.stopPropagation();

  private readonly handleClose = (event: Event): void => {
    event.stopPropagation();
    this.said = '';
    this.change(0);
  };

  // What the item does with a key, such as a player that jumps ahead, comes first.
  private isOfItem(event: Event): boolean {
    const item = this.item();
    return !isPicture(item) && item !== undefined && event.composedPath().includes(item);
  }

  private actionOf(key: string): (() => void) | undefined {
    const forward = getComputedStyle(this.host).direction === 'rtl' ? -1 : 1;
    const scroll = (left: number, top: number) => (): void => this.stage?.scrollBy({ left, top });
    const arrows: Readonly<Record<string, () => void>> =
      this.zoom > 1
        ? { ArrowRight: scroll(80, 0), ArrowLeft: scroll(-80, 0), ArrowDown: scroll(0, 80), ArrowUp: scroll(0, -80) }
        : { ArrowRight: () => this.goTo(this.current + forward), ArrowLeft: () => this.goTo(this.current - forward) };
    const actions: Readonly<Record<string, () => void>> = {
      ...arrows,
      Home: () => this.goTo(1),
      End: () => this.goTo(this.items().length),
      '+': () => this.zoomTo(zoomFrom(this.zoom, 1)),
      '=': () => this.zoomTo(zoomFrom(this.zoom, 1)),
      '-': () => this.zoomTo(zoomFrom(this.zoom, -1)),
      '0': () => this.zoomTo(1),
    };
    return actions[key];
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || this.isOfItem(event)) {
      return;
    }
    const action = this.actionOf(event.key);
    if (action) {
      event.preventDefault();
      action();
    }
  };

  private readonly handlePointerDown = (event: PointerEvent): void => {
    this.from = isPicture(this.item()) ? { x: event.clientX, y: event.clientY } : null;
  };

  // A mouse moves a picture that is larger than the stage. A finger does so by scrolling.
  private readonly handlePointerMove = (event: PointerEvent): void => {
    if (this.from && this.zoom > 1 && event.pointerType === 'mouse' && event.buttons === 1) {
      this.stage?.scrollBy({ left: this.from.x - event.clientX, top: this.from.y - event.clientY, behavior: 'instant' });
      this.from = { x: event.clientX, y: event.clientY };
    }
  };

  private readonly handlePointerUp = (event: PointerEvent): void => {
    const { from } = this;
    this.from = null;
    if (!from || this.zoom > 1 || event.pointerType === 'mouse') {
      return;
    }
    const way = swipeOf(event.clientX - from.x, event.clientY - from.y);
    if (way !== 0) {
      this.goTo(this.current + way * (getComputedStyle(this.host).direction === 'rtl' ? -1 : 1));
    }
  };

  private readonly handleDoubleClick = (): void => this.zoomTo(this.zoom > 1 ? 1 : 2);

  private readonly handleFullScreen = (): void => {
    this.isFull = document.fullscreenElement !== null;
  };

  // A browser may refuse, for example in a frame of another page. The window then stays as it is.
  private readonly toggleFullScreen = (): void => {
    const change = this.isFull ? document.exitFullscreen() : this.base?.requestFullscreen();
    change?.catch(() => undefined);
  };

  private buttons(): readonly BarButton[] {
    const count = this.items().length;
    const say = (key: Parameters<typeof textOf>[1]): string => textOf(this.host, key);
    const moves: BarButton[] = [
      { part: 'previous', text: say('previous'), icon: 'chevron-left', off: this.current <= 1, press: () => this.goTo(this.current - 1) },
      { part: 'next', text: say('next'), icon: 'chevron-right', off: this.current >= count, press: () => this.goTo(this.current + 1) },
    ];
    const zooms: BarButton[] = [
      { part: 'zoom-out', text: say('zoomOut'), icon: 'zoom-out', off: this.zoom === 1, press: () => this.zoomTo(zoomFrom(this.zoom, -1)) },
      { part: 'zoom-in', text: say('zoomIn'), icon: 'zoom-in', off: this.zoom === ZOOMS.at(-1), press: () => this.zoomTo(zoomFrom(this.zoom, 1)) },
    ];
    const full: BarButton = {
      part: 'full-screen',
      text: say(this.isFull ? 'exitFullScreen' : 'fullScreen'),
      icon: this.isFull ? 'collapse' : 'expand',
      off: false,
      press: this.toggleFullScreen,
    };
    return [...(count > 1 ? moves : []), ...(isPicture(this.item()) ? zooms : []), ...(document.fullscreenEnabled ? [full] : [])];
  }

  // A button with nowhere to go stays focusable, so a person who presses it to the end does not lose their place.
  private renderButton({ part, text, icon, off, press }: BarButton) {
    return (
      <button
        key={part}
        part={`${part}-button`}
        class="cf-button cf-button--secondary cf-button--icon-only"
        type="button"
        autofocus={part === 'next'}
        aria-label={text}
        aria-disabled={off ? 'true' : undefined}
        onClick={press}
      >
        <Icon name={icon} class="cf-button__icon" />
      </button>
    );
  }

  private renderStage() {
    const zoomed = this.zoom > 1;
    const classes = {
      'cf-lightbox__stage': true,
      'cf-lightbox__stage--picture': isPicture(this.item()),
      'cf-lightbox__stage--zoomed': zoomed,
    };
    return (
      <div
        part="stage"
        class={classes}
        ref={(stage) => (this.stage = stage)}
        role={zoomed ? 'region' : undefined}
        tabindex={zoomed ? '0' : undefined}
        aria-label={zoomed ? nameOf(this.item()) || this.position() : undefined}
        onPointerDown={this.handlePointerDown}
        onPointerMove={this.handlePointerMove}
        onPointerUp={this.handlePointerUp}
        onDblClick={this.handleDoubleClick}
      >
        <div class="cf-lightbox__canvas" style={{ '--_zoom': String(this.zoom) }}>
          <slot name={`item-${this.current - 1}`}></slot>
        </div>
      </div>
    );
  }

  render() {
    const items = this.items();
    nameSlots(items, (index) => `item-${index}`);
    const item = this.item();
    return (
      <cf-modal-dialog
        part="dialog"
        size="full"
        open={item !== undefined}
        heading={item ? this.heading() : ''}
        onCf-open={this.handleOpen}
        onCf-close={this.handleClose}
        onKeyDown={this.handleKeydown}
      >
        {item ? (
          <div part="base" class="cf-lightbox" ref={(base) => (this.base = base)} onFullscreenchange={this.handleFullScreen}>
            {this.renderStage()}
            <div part="bar" class="cf-lightbox__bar">
              <p part="caption" class="cf-lightbox__caption">
                {item.getAttribute('data-caption')}
              </p>
              <div class="cf-lightbox__buttons">{this.buttons().map((button) => this.renderButton(button))}</div>
            </div>
          </div>
        ) : null}
        <p class="cf-visually-hidden-text" role="status">
          {this.said}
        </p>
      </cf-modal-dialog>
    );
  }
}
