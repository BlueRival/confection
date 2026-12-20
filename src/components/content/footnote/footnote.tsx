// Implements components/footnote/spec.md, spec version 0.2.0. Renders the css-elements footnote inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { isSlot } from '../../../shared/slots';

/**
 * Footnotes list the notes that the reference marks in the running text point to. Each note is a `cf-footnote-item`
 * between the tags, with an `id` that the reference mark points to and a `reference` that is the `id` of its
 * reference mark. The heading is an attribute. The notes are numbered in the order they appear.
 *
 * @slot - The notes: `cf-footnote-item` elements.
 * @part base - The notes section.
 * @part title - The heading, at `heading-level`.
 * @part list - The list of notes, an `ol` element.
 */
@Component({
  tag: 'cf-footnote',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'footnote.css', 'footnote.host.css'],
  shadow: true,
})
export class CfFootnote {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;

  // Each note knows its number, which its backlink names for assistive technology.
  private readonly numberNotes = (event: Event): void => {
    const slot = event.target;
    if (!isSlot(slot)) {
      return;
    }
    slot
      .assignedElements()
      .filter((note) => 'number' in note)
      .forEach((note, index) => {
        Reflect.set(note, 'number', index + 1);
      });
  };

  render() {
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <section part="base" class="cf-footnote" aria-labelledby={this.heading ? 'title' : undefined}>
        {this.heading ? (
          <Heading part="title" class="cf-footnote__title" id="title">
            {this.heading}
          </Heading>
        ) : null}
        <ol part="list" class="cf-footnote__list" role="list">
          <slot onSlotchange={this.numberNotes}></slot>
        </ol>
      </section>
    );
  }
}
