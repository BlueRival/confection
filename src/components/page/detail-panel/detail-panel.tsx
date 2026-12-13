// Implements layouts/detail-page/spec.md, spec version 0.2.0. One section of a record, drawn with the css-elements detail page.
import { Component, Element, Prop, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { marked } from '../../../shared/text-kinds';

/**
 * One section of a record: a bordered panel with a title, the content between the tags, and, when `bx-activity-item`
 * tags are inside, the history of the record as a list. A link to a longer view, such as "View all activity", goes in the
 * `link` slot beside the title. Put the panels in a `bx-tabs-panel` of a `bx-detail-page`.
 *
 * @slot - The content of the section: a `bx-key-value-list`, a `bx-progress-bar`, a table, or text.
 * @slot link - A link beside the title.
 * @part base - The panel.
 * @part header - The row of the title and the link. It is drawn only when there is a link.
 * @part title - The title, a heading.
 * @part activity - The history, an ordered list.
 * @part item - One entry of the history.
 * @part time - The time of an entry.
 */
@Component({
  tag: 'bx-detail-panel',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../detail-page/detail-page.css',
    '../../cards/card/card.css', 'detail-panel.host.css',
  ],
  shadow: true,
})
export class BxDetailPanel {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;

  private readonly items = new ChildItems(() => this.host, 'bx-activity-item', 'activity');
  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.items.connect();
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
    this.slots.disconnect();
  }

  private renderActivity(items: Element[]) {
    return (
      <ol part="activity" class="bx-detail-page__activity">
        {items.map((item, index) => (
          <li part="item" class="bx-detail-page__activity-item">
            <time part="time" class="bx-detail-page__activity-time">{marked(itemText(item, 'time'))}</time>
            <span class="bx-detail-page__activity-text"><slot name={this.items.slotName(index)}></slot></span>
          </li>
        ))}
      </ol>
    );
  }

  render() {
    const Title = headingTag(this.headingLevel, 2);
    const title = <Title part="title" class="bx-card__title" id="title">{this.heading}</Title>;
    const items = this.items.elements;
    const head = this.slots.has('link')
      ? <div part="header" class="bx-detail-page__panel-header">{title}<slot name="link"></slot></div>
      : this.heading ? title : null;
    return (
      <section part="base" class="bx-detail-page__panel" aria-labelledby={this.heading ? 'title' : undefined}>
        {head}
        <slot></slot>
        {items.length ? this.renderActivity(items) : null}
      </section>
    );
  }
}
