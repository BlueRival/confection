// Shows small pictures in a grid, and one of them large in a lightbox.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import type { Size } from '../../../shared/setting-types';
import type { GalleryPicture } from './image-gallery.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { pictures: [] as GalleryPicture[] };

/**
 * A set of small pictures in a grid. A press on one opens it in a lightbox, where the buttons, the arrow keys and a swipe go to the picture before and after
 * it, and where it can be made larger.
 *
 * @fires cf-picture-change - When another picture is shown large, and when the lightbox closes. `detail.current` is the position of the picture, counted from 1, or 0 when none is shown.
 * @part list - The list of small pictures.
 * @part button - The button around each small picture.
 * @part caption - The line under a small picture.
 * @part lightbox - The lightbox. Its own parts are those of `cf-lightbox`.
 */
@Component({
  tag: 'cf-image-gallery',
  styleUrls: ['../../../shared/shadow-base.css', 'image-gallery.css', 'image-gallery.host.css'],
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

  /** When another picture is shown large, and when the lightbox closes. */
  @Event({ eventName: 'cf-picture-change', bubbles: true, composed: true, cancelable: false }) cfPictureChange!: EventEmitter<{ current: number }>;

  componentWillRender(): void {
    applyDefaults<CfImageGallery>(this, DEFAULTS);
  }

  private change(current: number): void {
    if (current === this.current) {
      return;
    }
    this.current = current;
    this.cfPictureChange.emit({ current });
  }

  // The event of the lightbox stays inside: the page hears of the change from cf-picture-change.
  private readonly handleItem = (event: CustomEvent<{ current: number }>): void => {
    event.stopPropagation();
    this.change(event.detail.current);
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

  render() {
    return [
      <ul
        part="list"
        role="list"
        class={{ 'cf-image-gallery': true, [`cf-image-gallery--${this.size}`]: this.size !== 'md' }}
        aria-label={this.label || undefined}
      >
        {this.pictures.map((one, index) => this.renderThumbnail(one, index))}
      </ul>,
      <cf-lightbox part="lightbox" current={this.current} onCf-item-change={this.handleItem}>
        {this.pictures.map(({ src, alt, caption }) => (
          <img key={src} src={src} alt={alt} loading="lazy" data-caption={caption} />
        ))}
      </cf-lightbox>,
    ];
  }
}
