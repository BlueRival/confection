// A set of options shown as joined segments, for switching a view or a mode, or for turning several things on and off.
import { AttachInternals, Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { isIconName, segmentsOf, stepIndex } from './segmented-control.helpers';
import type { Segment, SegmentOption } from './segmented-control.types';
import { mutationObserver } from '../../../shared/observers';
import type { Size } from '../../../shared/setting-types';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { targetOf } from '../../../shared/event-target';

/**
 * A set of mutually exclusive options shown as joined segments, for switching a view or a mode, such as List, Board, and
 * Calendar. Put one `cf-segmented-control-option` inside it for each option, or set `options`. Follows the Radio Group
 * pattern of the WAI-ARIA Authoring Practices: the arrow keys move focus and choose the option.
 *
 * With `multiple` the user chooses any number of options, such as Bold and Italic. Each segment is then a button that is on or
 * off, and the choice is in `values` in place of `value`.
 *
 * Each entry of `options` is `{ value, label, icon, disabled }`. `value` defaults to `label`.
 *
 * @slot - The `cf-segmented-control-option` elements.
 * @fires change - When the user chooses an option. `detail.value` is the value of the new option, and with `multiple`
 *   `detail.values` holds all chosen values. The `value` or `values` property already holds them.
 * @fires input - When the user chooses an option, before `change`. `detail` is the same.
 * @part container - The group that holds the segments.
 * @part segment - One segment.
 * @part label - The text of a segment.
 * @part icon - The icon of a segment.
 */
@Component({
  tag: 'cf-segmented-control',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'segmented-control.css', 'segmented-control.host.css'],
  shadow: true,
  formAssociated: true,
})
export class CfSegmentedControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The value of the chosen option. */
  @Prop({ reflect: true, mutable: true }) value = '';
  /** Lets the user choose any number of options. The choice is in `values`. */
  @Prop({ reflect: true }) multiple = false;
  /** The values of the chosen options, when `multiple` is on. */
  @Prop({ mutable: true }) values: string[] = [];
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
  private initialValues: string[] = [];
  private pendingFocus: number | null = null;
  private readonly observer = mutationObserver(() => this.collect());

  connectedCallback(): void {
    this.observer.observe(this.host, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['value', 'icon', 'disabled'],
    });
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
    this.values = this.initialValues;
  }

  formStateRestoreCallback(state: FormValue): void {
    const values = savedEntries(state);
    if (values) {
      this.values = values;
    } else if (typeof state === 'string') {
      this.value = state;
    }
  }

  componentWillLoad(): void {
    this.initialValue = this.value;
    this.initialValues = this.values;
  }

  componentDidLoad(): void {
    this.syncFormValue();
  }

  componentDidRender(): void {
    if (this.pendingFocus === null) {
      return;
    }
    this.buttons()[this.pendingFocus]?.focus();
    this.pendingFocus = null;
  }

  @Watch('value')
  @Watch('values')
  @Watch('multiple')
  syncFormValue(): void {
    this.internals.setFormValue(this.multiple ? this.formData() : this.value || null);
  }

  // Each chosen value under the same name, as a group of checkboxes sends them.
  private formData(): FormData | null {
    if (!this.name) {
      return null;
    }
    const data = new FormData();
    for (const value of this.values) {
      data.append(this.name, value);
    }
    return data;
  }

  private collect(): void {
    this.fromChildren = [...this.host.children]
      .filter((el) => el.localName === 'cf-segmented-control-option')
      .map((el) => {
        const label = (el.textContent ?? '').trim();
        return { value: el.getAttribute('value') ?? label, label, icon: el.getAttribute('icon') ?? '', disabled: el.hasAttribute('disabled') };
      });
  }

  private segments(): Segment[] {
    return this.options?.length ? segmentsOf(this.options) : this.fromChildren;
  }

  private buttons(): HTMLElement[] {
    return [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[part="segment"]') ?? [])];
  }

  private choose(value: string, focus = false): void {
    const segments = this.segments();
    const index = segments.findIndex((s) => s.value === value);
    const segment = segments[index];
    if (!segment || segment.disabled || this.disabled) {
      return;
    }
    const changed = value !== this.value;
    this.value = value;
    // A changed value draws again first, so focus moves after that drawing.
    if (focus && changed) {
      this.pendingFocus = index;
    } else if (focus) {
      this.buttons()[index]?.focus();
    }
    if (changed) {
      this.tell({ value });
    }
  }

  // Turns one option on or off. The values keep the order of the segments.
  private flip(segment: Segment): void {
    if (segment.disabled || this.disabled) {
      return;
    }
    const { value } = segment;
    const on = !this.values.includes(value);
    this.values = this.segments()
      .map((s) => s.value)
      .filter((v) => (v === value ? on : this.values.includes(v)));
    this.tell({ value, values: this.values });
  }

  private tell(detail: { readonly value: string; readonly values?: readonly string[] }): void {
    this.host.dispatchEvent(new CustomEvent('input', { detail, bubbles: true, composed: true }));
    this.host.dispatchEvent(new CustomEvent('change', { detail, bubbles: true }));
  }

  // The arrow keys belong to the radio group. With `multiple` each segment is a button of its own, reached with Tab.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (this.multiple) {
      return;
    }
    const rtl = getComputedStyle(this.host).direction === 'rtl';
    const hit = targetOf(event, globalThis.Element).closest('[role="radio"]');
    const current = hit instanceof HTMLElement ? this.buttons().indexOf(hit) : -1;
    const forward = [rtl ? 'ArrowLeft' : 'ArrowRight', 'ArrowDown'];
    const back = [rtl ? 'ArrowRight' : 'ArrowLeft', 'ArrowUp'];
    const segments = this.segments();
    let next = -1;
    if (forward.includes(event.key)) {
      next = stepIndex(segments, current, 1);
    } else if (back.includes(event.key)) {
      next = stepIndex(segments, current, -1);
    } else if (event.key === 'Home') {
      next = stepIndex(segments, -1, 1);
    } else if (event.key === 'End') {
      next = stepIndex(segments, segments.length, -1);
    } else {
      return;
    }
    event.preventDefault();
    const target = segments[next];
    if (next >= 0 && target) {
      this.choose(target.value, true);
    }
  };

  // The role and the state of a segment: a toggle button, or a radio button of which one is the Tab stop.
  private semantics(segment: Segment, index: number, selected: number, tabStop: number) {
    if (this.multiple) {
      return { 'aria-pressed': this.values.includes(segment.value) ? 'true' : 'false', tabindex: segment.disabled || this.disabled ? '-1' : '0' };
    }
    return { role: 'radio', 'aria-checked': index === selected ? 'true' : 'false', tabindex: index === tabStop && !this.disabled ? '0' : '-1' };
  }

  private renderSegment(segment: Segment, index: number, selected: number, tabStop: number) {
    const off = segment.disabled || this.disabled;
    const narrow = Boolean(segment.icon);
    return (
      <button
        part="segment"
        type="button"
        {...this.semantics(segment, index, selected, tabStop)}
        class={{ 'cf-segmented-control__segment': true, 'cf-segmented-control__segment--icon-narrow': narrow }}
        aria-disabled={off ? 'true' : undefined}
        aria-label={segment.icon ? segment.label : undefined}
        onClick={() => (this.multiple ? this.flip(segment) : this.choose(segment.value))}
      >
        {isIconName(segment.icon) ? <Icon name={segment.icon} class="cf-segmented-control__icon" /> : null}
        <span
          part="label"
          class={{ 'cf-segmented-control__label': true, 'cf-segmented-control__label--icon-narrow': narrow }}
          data-text={segment.label}
        >
          {segment.label}
        </span>
      </button>
    );
  }

  render() {
    const segments = this.segments();
    const selected = segments.findIndex((s) => s.value === this.value && !s.disabled);
    // With no selection, the first enabled segment is the Tab stop.
    const tabStop = selected >= 0 ? selected : segments.findIndex((s) => !s.disabled);
    const classes = {
      'cf-segmented-control': true,
      'cf-segmented-control--sm': this.size === 'sm',
      'cf-segmented-control--lg': this.size === 'lg',
      'cf-segmented-control--full-width': this.fullWidth,
    };
    return (
      <div
        part="container"
        class={classes}
        role={this.multiple ? 'group' : 'radiogroup'}
        aria-label={this.label || undefined}
        aria-disabled={this.disabled ? 'true' : undefined}
        onKeyDown={this.handleKeydown}
      >
        {segments.map((segment, i) => this.renderSegment(segment, i, selected, tabStop))}
        <span hidden>
          <slot></slot>
        </span>
      </div>
    );
  }
}
