// A set of mutually exclusive options shown as joined segments, for switching a view or a mode.
import { AttachInternals, Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { isIconName, segmentsOf, stepIndex } from './segmented-control.helpers';
import type { Segment, SegmentOption } from './segmented-control.types';
import { mutationObserver } from '../../../shared/observers';
import type { Size } from '../../../shared/setting-types';

// The slot only collects the option elements, so it is hidden. A slot element has no `hidden` setting in the JSX types.
const HIDDEN = { hidden: true };

/**
 * A set of mutually exclusive options shown as joined segments, for switching a view or a mode, such as List, Board, and
 * Calendar. Put one `bx-segmented-control-option` inside it for each option, or set `options`. Follows the Radio Group
 * pattern of the WAI-ARIA Authoring Practices: the arrow keys move focus and choose the option.
 *
 * Each entry of `options` is `{ value, label, icon, disabled }`. `value` defaults to `label`.
 *
 * @slot - The `bx-segmented-control-option` elements.
 * @fires change - When the user chooses an option. `detail.value` is the value of the new option. The `value` property
 *   already holds it.
 * @fires input - When the user chooses an option, before `change`. `detail.value` is the new value.
 * @part container - The radio group that holds the segments.
 * @part segment - One segment.
 * @part label - The text of a segment.
 * @part icon - The icon of a segment.
 */
@Component({
  tag: 'bx-segmented-control',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'segmented-control.css', 'segmented-control.host.css'],
  shadow: true,
  formAssociated: true,
})
export class BxSegmentedControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The value of the chosen option. */
  @Prop({ reflect: true, mutable: true }) value = '';
  /** The accessible name of the group. */
  @Prop() label = '';
  /** The name the value is sent under with a form. */
  @Prop() name?: string;
  /** The size of the control: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** Fills the width of its container. */
  @Prop({ reflect: true }) fullWidth = false;
  /** Blocks the whole control. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** The choices, as a list. */
  @Prop() options: SegmentOption[] = [];

  @State() private fromChildren: Segment[] = [];

  private initialValue = '';
  private pendingFocus: number | null = null;
  private readonly observer = mutationObserver(() => this.collect());

  connectedCallback(): void {
    this.observer.observe(this.host, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['value', 'icon', 'disabled'] });
    this.collect();
  }

  disconnectedCallback(): void {
    this.observer.disconnect();
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  formResetCallback(): void {
    this.value = this.initialValue;
  }

  componentWillLoad(): void {
    this.initialValue = this.value;
  }

  componentDidLoad(): void {
    this.syncFormValue();
  }

  componentDidRender(): void {
    if (this.pendingFocus === null) return;
    this.buttons()[this.pendingFocus]?.focus();
    this.pendingFocus = null;
  }

  @Watch('value')
  syncFormValue(): void {
    this.internals.setFormValue(this.value || null);
  }

  private collect(): void {
    this.fromChildren = [...this.host.children]
      .filter((el) => el.localName === 'bx-segmented-control-option')
      .map((el) => {
        const label = (el.textContent ?? '').trim();
        return { value: el.getAttribute('value') ?? label, label, icon: el.getAttribute('icon') ?? '', disabled: el.hasAttribute('disabled') };
      });
  }

  private segments(): Segment[] {
    return this.options?.length ? segmentsOf(this.options) : this.fromChildren;
  }

  private buttons(): HTMLElement[] {
    return [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[role="radio"]') ?? [])];
  }

  private choose(value: string, focus = false): void {
    const segments = this.segments();
    const index = segments.findIndex((s) => s.value === value);
    const segment = segments[index];
    if (!segment || segment.disabled || this.disabled) return;
    const changed = value !== this.value;
    this.value = value;
    // A changed value draws again first, so focus moves after that drawing.
    if (focus && changed) this.pendingFocus = index;
    else if (focus) this.buttons()[index]?.focus();
    if (changed) {
      this.host.dispatchEvent(new CustomEvent('input', { detail: { value }, bubbles: true, composed: true }));
      this.host.dispatchEvent(new CustomEvent('change', { detail: { value }, bubbles: true }));
    }
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const rtl = getComputedStyle(this.host).direction === 'rtl';
    const hit = (event.target as Element).closest('[role="radio"]');
    const current = hit instanceof HTMLElement ? this.buttons().indexOf(hit) : -1;
    const forward = [rtl ? 'ArrowLeft' : 'ArrowRight', 'ArrowDown'];
    const back = [rtl ? 'ArrowRight' : 'ArrowLeft', 'ArrowUp'];
    const segments = this.segments();
    let next = -1;
    if (forward.includes(event.key)) next = stepIndex(segments, current, 1);
    else if (back.includes(event.key)) next = stepIndex(segments, current, -1);
    else if (event.key === 'Home') next = stepIndex(segments, -1, 1);
    else if (event.key === 'End') next = stepIndex(segments, segments.length, -1);
    else return;
    event.preventDefault();
    const target = segments[next];
    if (next >= 0 && target) this.choose(target.value, true);
  };

  private readonly handleSlotChange = (): void => {
    this.collect();
  };

  private renderSegment(segment: Segment, index: number, selected: number, tabStop: number) {
    const off = segment.disabled || this.disabled;
    const narrow = Boolean(segment.icon);
    return (
      <button part="segment" type="button" role="radio" class={{ 'bx-segmented-control__segment': true, 'bx-segmented-control__segment--icon-narrow': narrow }}
        aria-checked={index === selected ? 'true' : 'false'} aria-disabled={off ? 'true' : undefined}
        aria-label={segment.icon ? segment.label : undefined} tabindex={index === tabStop && !this.disabled ? '0' : '-1'}
        onClick={() => this.choose(segment.value)}>
        {isIconName(segment.icon) ? <Icon name={segment.icon} class="bx-segmented-control__icon" /> : null}
        <span part="label" class={{ 'bx-segmented-control__label': true, 'bx-segmented-control__label--icon-narrow': narrow }} data-text={segment.label}>{segment.label}</span>
      </button>
    );
  }

  render() {
    const segments = this.segments();
    const selected = segments.findIndex((s) => s.value === this.value && !s.disabled);
    // With no selection, the first enabled segment is the Tab stop.
    const tabStop = selected >= 0 ? selected : segments.findIndex((s) => !s.disabled);
    const classes = {
      'bx-segmented-control': true,
      'bx-segmented-control--sm': this.size === 'sm',
      'bx-segmented-control--lg': this.size === 'lg',
      'bx-segmented-control--full-width': this.fullWidth,
    };
    return (
      <div part="container" class={classes} role="radiogroup" aria-label={this.label || undefined}
        aria-disabled={this.disabled ? 'true' : undefined} onKeyDown={this.handleKeydown}>
        {segments.map((segment, i) => this.renderSegment(segment, i, selected, tabStop))}
        <slot {...HIDDEN} onSlotchange={this.handleSlotChange}></slot>
      </div>
    );
  }
}
