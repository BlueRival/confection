// One note of a cf-footnote.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

/**
 * One note of a `cf-footnote`. Give it an `id` that its reference mark points to, and a `reference` that is the `id` of
 * that reference mark, so the backlink returns the reader to the sentence. The note is the content between the tags.
 *
 * @slot - The text of the note. It may hold links.
 * @part base - The note.
 * @part text - The paragraph that holds the text and the backlink.
 * @part backlink - The link back to the reference mark. Not drawn when `reference` is empty.
 */
@Component({
  tag: 'cf-footnote-item',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../media/icon/icon.css',
    'footnote.css',
    'footnote-item.host.css',
  ],
  shadow: true,
})
export class CfFootnoteItem extends CfInteractive {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The `id` of the reference mark in the running text. The backlink returns the reader to it. */
  @Prop() reference = '';
  /** The number of the note. The list of notes sets it. */
  @Prop({ mutable: true }) number = 0;

  connectedCallback(): void {
    // The note is one item of the list of the notes.
    this.internals.role = 'listitem';
  }

  render() {
    return (
      <div part="base" class="cf-footnote__item">
        <p part="text" class="cf-footnote__text">
          <slot></slot>
          {this.reference ? (
            <a part="backlink" class="cf-footnote__backlink" href={`#${this.reference}`}>
              <Icon name="arrow-up" class="cf-icon" />
              <span class="cf-visually-hidden-text">{textOf(this.host, 'backToReference', { n: this.number || '' })}</span>
            </a>
          ) : null}
        </p>
      </div>
    );
  }
}
