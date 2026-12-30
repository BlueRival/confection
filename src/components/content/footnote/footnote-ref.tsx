// A reference mark that points to a note of a cf-footnote.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

/**
 * A reference mark in the running text. It is a raised number that links to its note. The number is the content between
 * the tags. Give it an `id` that the backlink of the note points to, and a `note` that is the `id` of the note.
 *
 * @slot - The number of the footnote.
 * @part base - The `sup` element.
 * @part link - The link to the note.
 */
@Component({
  tag: 'cf-footnote-ref',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'footnote.css', 'footnote-ref.host.css'],
  shadow: true,
})
export class CfFootnoteRef extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The `id` of the note the mark links to. */
  @Prop() note = '';

  private readonly handleSlotChange = (): void => {
    forceUpdate(this.host);
  };

  render() {
    return (
      <sup part="base">
        <a
          part="link"
          class="cf-footnote__ref"
          href={`#${this.note}`}
          aria-label={textOf(this.host, 'footnoteNumber', { n: (this.host.textContent ?? '').trim() })}
        >
          <slot onSlotchange={this.handleSlotChange}></slot>
        </a>
      </sup>
    );
  }
}
