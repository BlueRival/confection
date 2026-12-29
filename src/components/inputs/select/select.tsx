// A control that picks one value from a list of options. It renders the form field and the select inside its shadow root.
// The list is the item's own, never the browser's menu.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfTextControl } from '../../../shared/text-control';
import { Icon } from '../../../shared/icon/icon';
import { inWindow, opensAbove } from '../../../shared/popup';
import { entriesOf, inFontOf, matchIndex, nearestEnabled } from './select.helpers';
import type { SelectEntry, SelectItem } from './select.types';
import { textOf } from '../../../shared/language/language';
import type { NativeControl } from '../../../shared/field';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';

// Characters typed one after the other within this many milliseconds make one search text, as in the pattern.
const TYPING_WINDOW = 500;
// PageUp and PageDown move this many options.
const PAGE = 10;

// Converts a computed length in px or rem to px.
const toPixels = (text: string): number => {
  const value = Number.parseFloat(text);
  return text.trim().endsWith('rem') ? value * Number.parseFloat(getComputedStyle(document.documentElement).fontSize) : value;
};

/**
 * A control that picks one value from a list of options, with its label, hint, and error message. It shows the chosen
 * option and a chevron, and a press anywhere on it opens the list. The list opens under the control, as wide as the control,
 * in the top layer of the page, so no parent clips it. Follows the Select-Only Combobox pattern of the WAI-ARIA Authoring
 * Practices.
 *
 * `options` is a list of `{ value, label, disabled, font }` or `{ group, options }`.
 * `font` draws a label in a font of its own, for a list of fonts. The element gives its value to the form it stands in, as
 * the native control does.
 *
 * @fires input - When the user chooses another option.
 * @fires change - When the user chooses another option, after `input`.
 * @part field - The form field around the label, hint, error, and select.
 * @part select - The control that shows the chosen option and takes the press.
 * @part icon - The chevron.
 * @part listbox - The list of options.
 * @part group - The heading of a group of options.
 * @part option - One option.
 */
@Component({
  tag: 'cf-select',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    'select.css',
    '../../../shared/floating-label.css',
    'select.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfSelect extends CfTextControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The choices, each as `{ value, label, disabled, font }`, or as `{ group, options }` for a group. */
  @Prop() options: SelectItem[] = [];
  /** Text shown while no option is chosen. The list then starts with this entry. */
  @Prop() placeholder = '';
  /** The height of the control: sm or md. */
  @Prop() size: 'sm' | 'md' = 'md';
  /** What the browser may fill in, as an autocomplete token. */
  @Prop() autocomplete?: string;
  /** Whether the item is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _active = -1;

  private typed = '';
  private typedAt = -Infinity;
  // What the last drawing saw, to find what changed since then.
  private seenOptions: SelectItem[] | undefined;
  private seenValue: string | undefined;
  private seenPlaceholder: string | undefined;
  private seenOpen = false;
  private seenActive = -1;

  private stopPresses?: () => void;

  private readonly outsidePointer = (path: PressPath): void => {
    if (this.open && !path.includes(this.host)) {
      this.close();
    }
  };

  private readonly reposition = (): void => {
    if (this.open) {
      this.place();
    }
  };

  // A scroll may come after the page above the control grew, so the list takes its place again: in the frame that follows, before it is painted.
  private readonly followScroll = (): void => {
    requestAnimationFrame(this.reposition);
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.stopPresses = watchPresses(this.outsidePointer);
    window.addEventListener('resize', this.reposition);
    window.addEventListener('scroll', this.followScroll, true);
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    window.removeEventListener('resize', this.reposition);
    window.removeEventListener('scroll', this.followScroll, true);
    this.open = false;
  }

  private get entries(): SelectEntry[] {
    return entriesOf(this.options, this.placeholder);
  }

  private get listbox(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('[role="listbox"]') ?? null;
  }

  // The entry that the value names, or null.
  private get chosen(): SelectEntry | null {
    return this.entries.find((e) => e.value === this.value) ?? null;
  }

  // A required select with nothing chosen is invalid. The control is a div, so the validity is the element's own.
  protected override copyValidity(control: NativeControl): void {
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (this.required && !this.value) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, 'chooseAnOption'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  // Without a placeholder the first enabled option is chosen at the start, and the value follows it.
  componentWillRender(): void {
    const changed = this.options !== this.seenOptions || this.value !== this.seenValue || this.placeholder !== this.seenPlaceholder;
    if (!this.placeholder && changed) {
      const all = this.entries;
      if (all.length && !all.some((o) => o.value === this.value)) {
        this.value = (all.find((o) => !o.disabled) ?? all[0])?.value ?? '';
      }
    }
    this.seenOptions = this.options;
    this.seenValue = this.value;
    this.seenPlaceholder = this.placeholder;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const toggled = this.open !== this.seenOpen;
    const moved = this._active !== this.seenActive;
    this.seenOpen = this.open;
    this.seenActive = this._active;
    // The list is shown and hidden with the open state. The first drawing, with the list closed, has nothing to hide.
    if (toggled) {
      this.togglePopover();
    } else if (moved && this.open) {
      this.scrollToActive();
    }
  }

  private togglePopover(): void {
    const listbox = this.listbox;
    if (listbox) {
      if (this.open) {
        listbox.showPopover?.();
        this.place();
        this.scrollToActive();
      } else {
        listbox.hidePopover?.();
      }
    }
  }

  // Puts the list under the control, as wide as the control and at its left edge, or above it when there is no room under
  // it and more room above. The list has its place on the page, so the browser itself moves it with the control when the page
  // scrolls. Its place changes only when the control scrolls inside a part of the page, or what is above it grows.
  private place(): void {
    const listbox = this.listbox;
    const control = this.control;
    const field = this.host.shadowRoot?.querySelector('.cf-select');
    if (!listbox || !control || !field) {
      return;
    }
    const box = control.getBoundingClientRect();
    const style = getComputedStyle(field);
    const gap = toPixels(style.getPropertyValue('--_gap'));
    const edge = toPixels(style.getPropertyValue('--_edge'));
    Object.assign(listbox.style, { inlineSize: `${box.width}px`, maxBlockSize: '' });
    const height = listbox.offsetHeight;
    const below = window.innerHeight - box.bottom - gap - edge;
    const above = box.top - gap - edge;
    const up = opensAbove(box, height + gap + edge);
    // A control outside the window has no room to measure, so its list keeps its full height.
    const room = inWindow(box) ? Math.max(up ? above : below, 0) : height;
    listbox.style.maxBlockSize = `${room}px`;
    const top = up ? box.top - gap - Math.min(height, room) : box.bottom + gap;
    Object.assign(listbox.style, { left: `${box.left + window.scrollX}px`, top: `${top + window.scrollY}px` });
  }

  // Keeps the active option in view in a list that scrolls. The page itself is not scrolled.
  private scrollToActive(): void {
    const option = this.host.shadowRoot?.getElementById(`option-${this._active}`);
    const listbox = this.listbox;
    if (!option || !listbox) {
      return;
    }
    if (option.offsetTop < listbox.scrollTop) {
      listbox.scrollTop = option.offsetTop;
    } else if (option.offsetTop + option.offsetHeight > listbox.scrollTop + listbox.clientHeight) {
      listbox.scrollTop = option.offsetTop + option.offsetHeight - listbox.clientHeight;
    }
  }

  // Opens the list on the chosen option, or on the first enabled one when nothing is chosen.
  private show(): void {
    if (this.disabled || this.open) {
      return;
    }
    const chosen = this.chosen;
    this._active = chosen ? chosen.index : nearestEnabled(this.entries, 0, 1);
    this.open = true;
  }

  private close(): void {
    this.open = false;
    this._active = -1;
    this.typed = '';
  }

  // Makes the entry the one the value names. Nothing happens for the value that is chosen already.
  private choose(entry: SelectEntry): void {
    if (entry.disabled) {
      return;
    }
    this.close();
    if (entry.value === this.value) {
      return;
    }
    this.value = entry.value;
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private chooseActive(): void {
    const entry = this.entries[this._active];
    if (entry) {
      this.choose(entry);
    } else {
      this.close();
    }
  }

  // Moves the active option to the nearest enabled one from `from` toward `step`. The list stays as it is when there is none.
  private moveFrom(from: number, step: number): void {
    const index = nearestEnabled(this.entries, from, step);
    if (index >= 0) {
      this._active = index;
    }
  }

  // Moves the active option to the entry that the typed text asks for. Opens the list first when it is closed.
  private type(character: string): void {
    const now = performance.now();
    this.typed = now - this.typedAt < TYPING_WINDOW ? `${this.typed}${character.toLowerCase()}` : character.toLowerCase();
    this.typedAt = now;
    this.show();
    const index = matchIndex(this.entries, this.typed, this._active);
    if (index >= 0) {
      this._active = index;
    }
  }

  private readonly handleClick = (): void => {
    if (this.disabled) {
      return;
    }
    if (this.open) {
      this.close();
    } else {
      this.show();
    }
  };

  private keyWhenClosed(event: KeyboardEvent): void {
    const { key } = event;
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
      event.preventDefault();
      this.show();
    } else if (key === 'Home' || key === 'End') {
      event.preventDefault();
      this.show();
      this.moveFrom(key === 'Home' ? 0 : this.entries.length - 1, key === 'Home' ? 1 : -1);
    }
  }

  private keyWhenOpen(event: KeyboardEvent): void {
    const { key, altKey } = event;
    const last = this.entries.length - 1;
    const at = this._active;
    if (key === 'Tab') {
      this.chooseActive();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp', 'Enter', ' ', 'Escape'].includes(key)) {
      return;
    }
    event.preventDefault();
    if (key === 'ArrowDown') {
      this.moveFrom(at + 1, 1);
    } else if (key === 'ArrowUp' && altKey) {
      this.chooseActive();
    } else if (key === 'ArrowUp') {
      this.moveFrom(at - 1, -1);
    } else if (key === 'Home') {
      this.moveFrom(0, 1);
    } else if (key === 'End') {
      this.moveFrom(last, -1);
    } else if (key === 'PageDown') {
      this.moveFrom(Math.min(last, at + PAGE), -1);
    } else if (key === 'PageUp') {
      this.moveFrom(Math.max(0, at - PAGE), 1);
    } else if (key === 'Enter' || key === ' ') {
      this.chooseActive();
    } else {
      event.stopPropagation();
      this.close();
    }
  }

  // The keys of the pattern. A key that does something has its default stopped, except Tab, which chooses and then moves on.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (this.disabled) {
      return;
    }
    const { key, altKey, ctrlKey, metaKey } = event;
    if (key.length === 1 && key !== ' ' && !altKey && !ctrlKey && !metaKey) {
      event.preventDefault();
      this.type(key);
    } else if (this.open) {
      this.keyWhenOpen(event);
    } else {
      this.keyWhenClosed(event);
    }
  };

  // Focus that leaves the control chooses the active option and closes the list, as the pattern says. Focus that stays inside
  // the element changes nothing.
  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (!this.open || (next instanceof Node && this.host.shadowRoot?.contains(next))) {
      return;
    }
    this.chooseActive();
  };

  // The label is not a native label of the control, which is a div, so it moves the focus itself.
  private readonly handleFieldClick = (event: MouseEvent): void => {
    const target = event.target;
    if (target instanceof window.Element && target.closest('label')) {
      this.control?.focus();
    }
  };

  private renderOption(entry: SelectEntry): VNode {
    const selected = entry.value === this.value;
    return (
      <div
        part="option"
        role="option"
        id={`option-${entry.index}`}
        aria-selected={selected ? 'true' : 'false'}
        aria-disabled={entry.disabled ? 'true' : undefined}
        class={{
          'cf-select__item': true,
          'cf-select__item--active': entry.index === this._active,
          'cf-select__item--selected': selected,
          'cf-select__item--placeholder': Boolean(entry.placeholder),
        }}
        onMouseDown={(e: MouseEvent) => e.preventDefault()}
        onClick={() => this.choose(entry)}
        onMouseMove={() => {
          if (!entry.disabled && this._active !== entry.index) {
            this._active = entry.index;
          }
        }}
      >
        <span class="cf-select__item-label" style={inFontOf(entry)}>
          {entry.label}
        </span>
        <span class="cf-select__check" aria-hidden="true">
          {selected ? <Icon name="check" class="cf-select__check-icon" /> : null}
        </span>
      </div>
    );
  }

  // The entries in order, with the options of a group together under the group's heading.
  private renderList(): VNode[] {
    const runs: { group: string | undefined; entries: SelectEntry[] }[] = [];
    for (const entry of this.entries) {
      const run = runs.at(-1);
      if (run && run.group === entry.group) {
        run.entries.push(entry);
      } else {
        runs.push({ group: entry.group, entries: [entry] });
      }
    }
    return runs.flatMap((run, number) =>
      run.group === undefined
        ? run.entries.map((entry) => this.renderOption(entry))
        : [
            <div role="group" aria-labelledby={`group-${number}`}>
              <div part="group" class="cf-select__group" id={`group-${number}`}>
                {run.group}
              </div>
              {run.entries.map((entry) => this.renderOption(entry))}
            </div>,
          ],
    );
  }

  private renderControl(): VNode {
    const showsPlaceholder = Boolean(this.placeholder) && !this.value;
    const classes = {
      'cf-select__control': true,
      'cf-select__control--custom': true,
      'cf-select__control--sm': this.size === 'sm',
      'cf-select__control--empty': showsPlaceholder,
    };
    return (
      <div
        part="select"
        id="control"
        role="combobox"
        class={classes}
        tabindex={this.disabled ? undefined : '0'}
        aria-labelledby="label"
        aria-controls="listbox"
        aria-expanded={this.open ? 'true' : 'false'}
        aria-activedescendant={this.open && this._active >= 0 ? `option-${this._active}` : undefined}
        aria-required={this.required ? 'true' : undefined}
        aria-disabled={this.disabled ? 'true' : undefined}
        aria-invalid={this.shownError ? 'true' : undefined}
        aria-describedby={this.describedBy}
        onClick={this.handleClick}
        onKeyDown={this.handleKeydown}
      >
        <span class="cf-select__value" style={inFontOf(this.chosen)}>
          {this.chosen?.label ?? ''}
        </span>
      </div>
    );
  }

  render(): VNode {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }} onClick={this.handleFieldClick}>
        {this.renderAbove()}
        {this.renderBox(
          <div class={{ 'cf-select': true, 'cf-select--open': this.open }} onFocusout={this.handleFocusout}>
            {this.renderControl()}
            <Icon name="chevron-down" class="cf-select__icon" />
            <div
              part="listbox"
              id="listbox"
              role="listbox"
              popover="manual"
              aria-labelledby="label"
              hidden={!this.open}
              class={{ 'cf-select__list': true, 'cf-select__list--sm': this.size === 'sm' }}
            >
              {this.renderList()}
            </div>
          </div>,
        )}
      </div>
    );
  }
}
