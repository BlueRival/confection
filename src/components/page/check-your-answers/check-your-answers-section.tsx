import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { ChildItems, itemText } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';

/**
 * One group of answers in `cf-check-your-answers`, such as the answers of one step. It holds a heading and the
 * `cf-check-your-answers-row` tags between the tags, and draws them as a list of terms and answers.
 *
 * @slot - The rows, as `cf-check-your-answers-row` tags.
 * @fires cf-change - The reader chose a Change or Add link. The detail holds `name` and `href` of the row.
 * @part base - The section.
 * @part title - The heading of the section.
 * @part list - The list of answers, a `dl` element.
 * @part row - One question with its answer and its link.
 * @part action - The cell of the Change or Add link.
 * @part link - The Change or Add link.
 */
@Component({
  tag: 'cf-check-your-answers-section',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'check-your-answers.css',
    '../../content/key-value-list/key-value-list.css',
    '../../text-styles/section-heading/section-heading.css',
    'check-your-answers-section.host.css',
  ],
  shadow: true,
})
export class CfCheckYourAnswersSection {
  @Element() host!: HTMLElement;

  /** The reader chose a Change or Add link. The detail holds `name` and `href` of the row. */
  @Event({ eventName: 'cf-change', bubbles: true, composed: true, cancelable: false }) cfChange!: EventEmitter<{ name: string; href: string }>;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;

  private readonly items = new ChildItems(() => this.host, 'cf-check-your-answers-row', 'row');

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  private change(event: Event, row: Element): void {
    event.preventDefault();
    this.cfChange.emit({ name: itemText(row, 'name'), href: itemText(row, 'change-href') });
  }

  private renderRow(row: Element): VNode {
    const label = itemText(row, 'label');
    const value = itemText(row, 'value');
    const text = value ? itemText(row, 'change-label') || textOf(this.host, 'change') : itemText(row, 'add-label') || textOf(this.host, 'add');
    return (
      <div part="row" class="cf-key-value-list__row cf-check-your-answers__row">
        <dt class="cf-key-value-list__key">{label}</dt>
        <dd class="cf-key-value-list__value">
          {value || <span class="cf-check-your-answers__empty">{itemText(row, 'empty-text') || textOf(this.host, 'notProvided')}</span>}
        </dd>
        <dd part="action" class="cf-check-your-answers__action">
          <a
            part="link"
            class="cf-check-your-answers__link"
            href={itemText(row, 'change-href') || '#'}
            onClick={(event: Event) => this.change(event, row)}
          >
            {text}
            <span class="cf-visually-hidden-text"> {label.toLowerCase()}</span>
          </a>
        </dd>
      </div>
    );
  }

  render(): VNode {
    const Title = headingTag(this.headingLevel, 2);
    return (
      <section part="base" class="cf-check-your-answers__section" aria-labelledby="title">
        <Title part="title" class="cf-section-heading" id="title">
          {this.heading}
        </Title>
        <dl part="list" class="cf-key-value-list cf-key-value-list--bordered cf-check-your-answers__list">
          {this.items.elements.map((row) => this.renderRow(row))}
        </dl>
      </section>
    );
  }
}
