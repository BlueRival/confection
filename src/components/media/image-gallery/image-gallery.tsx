// Shows small pictures in a grid, and one of them large in a dialog.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import type { Size } from '../../../shared/setting-types';
import type { GalleryPicture } from './image-gallery.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { pictures: [] as GalleryPicture[] };

/**
 * A set of small pictures in a grid. A press on one shows it large in a dialog, where the two buttons and the arrow keys go
 * to the picture before and after it.
 *
 * @fires cf-picture-change - When another picture is shown large, and when the dialog closes. `detail.current` is the position of the picture, counted from 1, or 0 when none is shown.
 * @part list - The list of small pictures.
 * @part button - The button around each small picture.
 * @part caption - The line under a picture, in the list and in the dialog.
 * @part dialog - The modal dialog.
 * @part picture - The large picture.
 * @part previous-button - The button that goes to the picture before.
 * @part next-button - The button that goes to the picture after.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-image-gallery',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'image-gallery.css',
    'image-gallery.host.css',
  ],
  shadow: true,
})
export class CfImageGallery {
  @Element() host!: HTMLElement;

  /** The pictures: a list of `{ src, alt, caption, thumbnail }`. `alt` says what the picture shows. `thumbnail` is a smaller file for the list. */
  @Prop({ mutable: true }) pictures: GalleryPicture[] = [];
  /** What the pictures are of. It names the list for screen readers. */
  @Prop() label = '';
  /** The least width of a small picture: sm, md, or lg. As many as fit go side by side. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** Shows each caption under its small picture as well. */
  @Prop({ reflect: true }) captions = false;
  /** The position of the picture that is shown large, counted from 1. 0 shows none. */
  @Prop({ reflect: true, mutable: true }) current = 0;

  /** What a screen reader says after a move to another picture. Empty until then, because opening the dialog reads its heading. */
  @State() said = '';
  /** When another picture is shown large, and when the dialog closes. */
  @Event({ eventName: 'cf-picture-change', bubbles: true, composed: true, cancelable: false }) cfPictureChange!: EventEmitter<{ current: number }>;

  componentWillRender(): void {
    applyDefaults<CfImageGallery>(this, DEFAULTS);
  }

  private position(): string {
    return textOf(this.host, 'pictureOf', { current: this.current, count: this.pictures.length });
  }

  private change(current: number): void {
    if (current === this.current) {
      return;
    }
    this.current = current;
    this.cfPictureChange.emit({ current });
  }

  private goTo(wanted: number): void {
    const next = Math.min(Math.max(wanted, 1), this.pictures.length);
    if (next === this.current) {
      return;
    }
    this.change(next);
    this.said = `${this.position()}: ${this.pictures[next - 1]?.alt ?? ''}`;
  }

  // The events of the dialog stay inside: the page hears of both from cf-picture-change.
  private readonly handleOpen = (event: Event): void => event.stopPropagation();

  private readonly handleClose = (event: Event): void => {
    event.stopPropagation();
    this.said = '';
    this.change(0);
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const forward = getComputedStyle(this.host).direction === 'rtl' ? -1 : 1;
    const places: Readonly<Record<string, number>> = {
      ArrowRight: this.current + forward,
      ArrowLeft: this.current - forward,
      Home: 1,
      End: this.pictures.length,
    };
    const place = places[event.key];
    if (place === undefined || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    event.preventDefault();
    this.goTo(place);
  };

  private renderThumbnail(picture: GalleryPicture, index: number) {
    return (
      <li class="cf-image-gallery__item">
        <button part="button" class="cf-image-gallery__button" type="button" aria-haspopup="dialog" onClick={() => this.change(index + 1)}>
          <img class="cf-image-gallery__thumbnail" src={picture.thumbnail || picture.src} alt={picture.alt} loading="lazy" />
        </button>
        {this.captions && picture.caption ? (
          <p part="caption" class="cf-image-gallery__caption">
            {picture.caption}
          </p>
        ) : null}
      </li>
    );
  }

  // A button with nowhere to go stays focusable, so a person who presses it to the end does not lose their place.
  private renderButtons() {
    const classes = 'cf-button cf-button--secondary';
    return (
      <div slot="footer" class="cf-image-gallery__buttons">
        <button
          part="previous-button"
          class={classes}
          type="button"
          aria-disabled={this.current <= 1 ? 'true' : undefined}
          onClick={() => this.goTo(this.current - 1)}
        >
          <Icon name="chevron-left" class="cf-button__icon cf-image-gallery__arrow" />
          {textOf(this.host, 'previous')}
        </button>
        <button
          part="next-button"
          class={classes}
          type="button"
          aria-disabled={this.current >= this.pictures.length ? 'true' : undefined}
          onClick={() => this.goTo(this.current + 1)}
        >
          {textOf(this.host, 'next')}
          <Icon name="chevron-right" class="cf-button__icon cf-image-gallery__arrow" />
        </button>
      </div>
    );
  }

  render() {
    const picture = this.pictures[this.current - 1];
    return [
      <ul
        part="list"
        role="list"
        class={{ 'cf-image-gallery': true, [`cf-image-gallery--${this.size}`]: this.size !== 'md' }}
        aria-label={this.label || undefined}
      >
        {this.pictures.map((one, index) => this.renderThumbnail(one, index))}
      </ul>,
      <cf-modal-dialog
        part="dialog"
        size="lg"
        open={picture !== undefined}
        heading={this.position()}
        onCf-open={this.handleOpen}
        onCf-close={this.handleClose}
        onKeyDown={this.handleKeydown}
      >
        {picture ? (
          <figure class="cf-image-gallery__large">
            <img part="picture" class="cf-image-gallery__picture" key={picture.src} src={picture.src} alt={picture.alt} />
            <figcaption part="caption" class="cf-image-gallery__caption">
              {picture.caption}
            </figcaption>
          </figure>
        ) : null}
        <p class="cf-visually-hidden-text" role="status">
          {this.said}
        </p>
        {this.renderButtons()}
      </cf-modal-dialog>,
    ];
  }
}
