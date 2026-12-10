import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { ChildItems, itemText } from '../../../shared/slots';

/**
 * One group of answers in `bx-check-your-answers`, such as the answers of one step. It holds a heading and the
 * `bx-check-your-answers-row` tags between the tags, and draws them as a list of terms and answers.
 *
 * @slot - The rows, as `bx-check-your-answers-row` tags.
 * @fires bx-change - The reader chose a Change or Add link. The detail holds `name` and `href` of the row.
 * @part base - The section.
 * @part title - The heading of the section.
 * @part list - The list of answers, a `dl` element.
 * @part row - One question with its answer and its link.
 * @part action - The cell of the Change or Add link.
 * @part link - The Change or Add link.
 */
@Component({
  tag: 'bx-check-your-answers-section',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'check-your-answers.css',
    '../../content/key-value-list/key-value-list.css', '../../text-styles/section-heading/section-heading.css', 'check-your-answers-section.host.css',
  ],
  shadow: true,
})
export class BxCheckYourAnswersSection {
  @Element() host!: HTMLElement;

  /** The reader chose a Change or Add link. The detail holds `name` and `href` of the row. */
  @Event({ eventName: 'bx-change', bubbles: true, composed: true, cancelable: false }) bxChange!: EventEmitter<{ name: string; href: string }>;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;

  private readonly items = new ChildItems(() => this.host, 'bx-check-your-answers-row', 'row');

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  private change(event: Event, row: Element): void {
    event.preventDefault();
    this.bxChange.emit({ name: itemText(row, 'name'), href: itemText(row, 'change-href') });
  }

  private renderRow(row: Element): VNode {
    const label = itemText(row, 'label');
    const value = itemText(row, 'value');
    const text = value ? itemText(row, 'change-label') || 'Change' : itemText(row, 'add-label') || 'Add';
    return (
      <div part="row" class="bx-key-value-list__row bx-check-your-answers__row">
        <dt class="bx-key-value-list__key">{label}</dt>
        <dd class="bx-key-value-list__value">{value || <span class="bx-check-your-answers__empty">{itemText(row, 'empty-text') || 'Not provided'}</span>}</dd>
        <dd part="action" class="bx-check-your-answers__action">
          <a part="link" class="bx-check-your-answers__link" href={itemText(row, 'change-href') || '#'} onClick={(event: Event) => this.change(event, row)}>{text}<span class="bx-visually-hidden-text"> {label.toLowerCase()}</span></a>
        </dd>
      </div>
    );
  }

  render(): VNode {
    const Title = headingTag(this.headingLevel, 2);
    return (
      <section part="base" class="bx-check-your-answers__section" aria-labelledby="title">
        <Title part="title" class="bx-section-heading" id="title">{this.heading}</Title>
        <dl part="list" class="bx-key-value-list bx-key-value-list--bordered bx-check-your-answers__list">
          {this.items.elements.map((row) => this.renderRow(row))}
        </dl>
      </section>
    );
  }
}
