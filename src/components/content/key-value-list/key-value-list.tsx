// Implements components/key-value-list/spec.md, spec version 0.2.0. Renders the css-elements key-value list inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { CfSkeletonElement, DEFAULT_SKELETON_ROWS, lineShape } from '../../../shared/skeleton';
import { ChildItems, itemText } from '../../../shared/slots';
import { isIdentifier, marked } from '../../../shared/text-kinds';
import type { MarkedPart } from '../../../shared/text-kinds';
import type { KeyValueRow } from './key-value-list.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  /** Pairs, `[{ label, value }]`, drawn before the rows between the tags. A pair with `rows` in place of `value` holds a list. */
  rows: [] as KeyValueRow[],
};

// Whether the value of a row between the tags is a list.
const holdsList = (row: Element): boolean => [...row.children].some((child) => child.localName === 'cf-key-value-list');

/**
 * A key-value list shows pairs of a label and a value, such as the facts about a project. Each pair is a
 * `cf-key-value-list-row` between the tags, with the label as an attribute and the value as its content. A list of plain
 * text pairs can also be set with the `rows` property. The list is a `dl` element, so assistive technology announces
 * the terms and their descriptions. A value can be another `cf-key-value-list`, to any depth: it is drawn under its label,
 * indented, and it is a group that has the label as its name.
 *
 * @slot - The rows: `cf-key-value-list-row` elements.
 * @part base - The list, a `dl` element.
 * @part row - One pair of a label and a value.
 * @part key - The label of a pair, a `dt` element.
 * @part value - The value, a `dd` element.
 * @part skeleton - The placeholder shapes, drawn while the data loads.
 */
@Component({
  tag: 'cf-key-value-list',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'key-value-list.css',
    '../../../shared/skeleton-shape.css',
    'key-value-list.host.css',
  ],
  shadow: true,
})
export class CfKeyValueList extends CfSkeletonElement {
  @Element() host!: HTMLElement;

  /** The look of the list: default, bordered, or inline. */
  @Prop({ reflect: true }) variant: 'default' | 'bordered' | 'inline' = 'default';
  /** The rows to show, as a list. */
  @Prop({ mutable: true }) rows: KeyValueRow[] = [];
  /** The number of rows that the skeleton draws while it is a skeleton. The default is 5. */
  @Prop() override skeletonRows = DEFAULT_SKELETON_ROWS;

  private readonly items = new ChildItems(() => this.host, 'cf-key-value-list-row', 'row');

  override connectedCallback(): void {
    super.connectedCallback();
    this.items.connect();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.items.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfKeyValueList>(this, DEFAULTS);
    this.nameAsGroup();
  }

  // A list that is the value of a row of another list is a group with the label of that row as its name, unless the page names it.
  private nameAsGroup(): void {
    const row = this.host.parentElement;
    if (row?.localName !== 'cf-key-value-list-row' || this.host.hasAttribute('aria-labelledby')) {
      return;
    }
    this.host.setAttribute('role', 'group');
    this.host.setAttribute('aria-label', itemText(row, 'label'));
  }

  private listClasses(): Record<string, boolean> {
    return { 'cf-key-value-list': true, [`cf-key-value-list--${this.variant}`]: this.variant !== 'default' };
  }

  // The skeleton keeps the list of the loaded form: the same classes and rows, with a shape for each key and each value.
  override renderSkeleton(rows: number): VNode {
    return (
      <dl part="skeleton" class={this.listClasses()} aria-hidden="true" inert>
        {Array.from({ length: rows }, () => (
          <div class="cf-key-value-list__row" data-skeleton-row>
            <dt class="cf-key-value-list__key">{lineShape('short')}</dt>
            <dd class="cf-key-value-list__value">{lineShape()}</dd>
          </div>
        ))}
      </dl>
    );
  }

  // A value that is one identifier keeps one line and ends with an ellipsis when it is too narrow, and its full text is its title.
  private renderRow(key: string, value: MarkedPart | MarkedPart[], text: string): VNode {
    const whole = isIdentifier(text);
    return (
      <div part="row" class="cf-key-value-list__row">
        <dt part="key" class="cf-key-value-list__key">
          {key}
        </dt>
        <dd part="value" class="cf-key-value-list__value" data-whole={whole} title={whole ? text : undefined}>
          {value}
        </dd>
      </div>
    );
  }

  // A pair whose value is a list: the label stands above the list, and the list is indented.
  private renderGroup(key: string, list: VNode): VNode {
    return (
      <div part="row" class="cf-key-value-list__row cf-key-value-list__row--group">
        <dt part="key" class="cf-key-value-list__key">
          {key}
        </dt>
        <dd part="value" class="cf-key-value-list__value">
          {list}
        </dd>
      </div>
    );
  }

  private renderGiven({ label, value = '', rows }: KeyValueRow): VNode {
    if (rows === undefined) {
      return this.renderRow(label, marked(value), value);
    }
    return this.renderGroup(label, <cf-key-value-list role="group" aria-label={label} rows={[...rows]}></cf-key-value-list>);
  }

  private renderItem(item: Element, index: number): VNode {
    const value = <slot name={this.items.slotName(index)}></slot>;
    const label = itemText(item, 'label');
    return holdsList(item) ? this.renderGroup(label, value) : this.renderRow(label, value, (item.textContent ?? '').trim());
  }

  override renderLoaded(): VNode {
    return (
      <dl part="base" class={this.listClasses()}>
        {this.rows.map((row) => this.renderGiven(row))}
        {this.items.elements.map((item, index) => this.renderItem(item, index))}
      </dl>
    );
  }
}
