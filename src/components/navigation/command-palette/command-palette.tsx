// A search over every command of an application, in a dialog. The window has the look of the modal dialog, and the list that of the global search.
import { Component, Element, Event, Method, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { matchingGroups, showOverPage } from './command-palette.helpers';
import type { PaletteCommand, PaletteGroup } from './command-palette.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { commands: [] as PaletteCommand[] };

/**
 * A window that finds a command or a page by a few typed letters and runs it, without leaving the keyboard. Follows the Combobox pattern of the WAI-ARIA
 * Authoring Practices.
 *
 * Each command is `{ label, value, group, icon, description, keywords, href }`.
 *
 * @fires bx-select - The user chose a command. Cancelable. `detail.value` is its `value`, or its `label` when it has no value. Unless canceled, the page goes to its `href`.
 * @fires bx-close - The palette has closed. `detail.reason` is `select`, `escape`, `close-button`, `backdrop`, `hotkey`, or `method`.
 * @part dialog - The native dialog element.
 * @part surface - The visible window.
 * @part input - The search field.
 * @part close-button - The close icon button.
 * @part list - The list of commands.
 * @part group - One group of commands.
 * @part option - One command.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-command-palette',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../overlays/modal-dialog/modal-dialog.css', '../global-search/global-search.css',
    'command-palette.css', 'command-palette.host.css'],
  shadow: true,
})
export class BxCommandPalette {
  @Element() host!: HTMLElement;

  /** Whether the palette is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The commands to find, as a list. */
  @Prop({ mutable: true }) commands: PaletteCommand[] = [];
  /** The accessible name of the window and of its field. */
  @Prop() label = 'Commands';
  /** Example text shown while the field is empty. */
  @Prop() placeholder = 'Search commands';
  /** The text shown when no command matches. */
  @Prop() noResultsText = 'No commands found. Try another word.';
  /** A letter that opens and closes the palette together with Ctrl, or Command on a Mac: `k`. Empty means the page opens it. */
  @Prop() hotkey = '';

  @State() _query = '';
  @State() _active = 0;
  /** The user chose a command. Cancelable. `detail.value` is its `value`, or its `label` when it has no value. Unless canceled, the page goes to its `href`. */
  @Event({ eventName: 'bx-select', bubbles: true, composed: true, cancelable: true }) bxSelect!: EventEmitter<{ value: string }>;
  /** The palette has closed. `detail.reason` is `select`, `escape`, `close-button`, `backdrop`, `hotkey`, or `method`. */
  @Event({ eventName: 'bx-close', bubbles: true, composed: true, cancelable: false }) bxClose!: EventEmitter<{ reason: string }>;

  private release: (() => void) | null = null;
  private reason = 'method';

  /** Opens the palette. */
  @Method()
  async show(): Promise<void> {
    this.open = true;
  }

  /** Closes the palette. */
  @Method()
  async close(): Promise<void> {
    this.closeFor('method');
  }

  private readonly handleHotkey = (event: KeyboardEvent): void => {
    const pressed = (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === this.hotkey.toLowerCase();
    if (!this.hotkey || !pressed) return;
    event.preventDefault();
    if (this.open) this.closeFor('hotkey');
    else this.open = true;
  };

  // The position in another list is another command, so the first one is active again.
  @Watch('commands')
  @Watch('_query')
  startAtFirst(): void {
    this._active = 0;
  }

  connectedCallback(): void {
    document.addEventListener('keydown', this.handleHotkey);
    // A palette that moves to another place in the page opens there again.
    if (this.open) this.sync();
  }

  disconnectedCallback(): void {
    document.removeEventListener('keydown', this.handleHotkey);
    this.release?.();
    this.release = null;
  }

  componentWillRender(): void {
    applyDefaults<BxCommandPalette>(this, DEFAULTS);
  }

  componentDidRender(): void {
    this.sync();
    if (this.open) this.byId(`option-${this._active}`)?.scrollIntoView({ block: 'nearest' });
  }

  private byId(id: string): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>(`#${id}`) ?? null;
  }

  // Brings the native dialog to the state of `open`.
  private sync(): void {
    const dialog = this.host.shadowRoot?.querySelector('dialog');
    if (!dialog || !this.host.isConnected || this.open === (this.release !== null)) return;
    if (this.open) {
      this.release = showOverPage(dialog);
      this.byId('input')?.focus();
      return;
    }
    this.release?.();
    this.release = null;
    this._query = '';
    this.bxClose.emit({ reason: this.reason });
    this.reason = 'method';
  }

  private closeFor(reason: string): void {
    this.reason = reason;
    this.open = false;
  }

  private choose(command: PaletteCommand | undefined): void {
    if (!command) return;
    this.closeFor('select');
    const proceed = !this.bxSelect.emit({ value: command.value ?? command.label }).defaultPrevented;
    if (proceed && command.href) window.location.assign(command.href);
  }

  private move(step: number, count: number): void {
    if (count > 0) this._active = (this._active + step + count) % count;
  }

  private readonly handleInput = (event: Event): void => {
    if (event.target instanceof HTMLInputElement) this._query = event.target.value;
  };

  // The arrow keys move through the commands while the focus stays in the field, so typing goes on at any time.
  private readonly handleInputKeydown = (event: KeyboardEvent): void => {
    const commands = matchingGroups(this.commands, this._query).flatMap((group) => group.commands);
    const actions: Partial<Record<string, () => void>> = {
      ArrowDown: () => this.move(1, commands.length),
      ArrowUp: () => this.move(-1, commands.length),
      Enter: () => this.choose(commands[this._active]),
    };
    const action = actions[event.key];
    // Enter and the arrows also belong to an input method that is open, as for Japanese text.
    if (!action || event.isComposing) return;
    event.preventDefault();
    action();
  };

  // The field and the close button are the two stops of Tab, so Tab goes from each to the other, and never behind the window.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab') return;
    event.preventDefault();
    this.byId(this.host.shadowRoot?.activeElement?.id === 'input' ? 'close' : 'input')?.focus();
  };

  private readonly handleCancel = (event: Event): void => {
    event.preventDefault();
    this.closeFor('escape');
  };

  private readonly handleBackdrop = (event: PointerEvent): void => {
    if (event.target === event.currentTarget) this.closeFor('backdrop');
  };

  // A press on anything but the field leaves the focus where it is, so the next typed letter still reaches the field.
  private readonly keepFocus = (event: MouseEvent): void => {
    if (!(event.target instanceof HTMLInputElement)) event.preventDefault();
  };

  private renderOption(command: PaletteCommand, index: number) {
    return (
      <div part="option" id={`option-${index}`} role="option" aria-selected={index === this._active ? 'true' : 'false'}
        class="bx-global-search__option bx-command-palette__option" onClick={() => this.choose(command)}>
        {command.icon ? <Icon name={command.icon} class="bx-command-palette__option-icon" /> : null}
        <span class="bx-command-palette__option-text">
          <span class="bx-global-search__option-title">{command.label}</span>
          {command.description ? <span class="bx-global-search__option-detail">{command.description}</span> : null}
        </span>
      </div>
    );
  }

  private renderGroup({ name, first, commands }: PaletteGroup) {
    const id = `group-${first}`;
    return (
      <div part="group" class="bx-global-search__group" role="group" aria-labelledby={name ? id : undefined}>
        {name ? <div id={id} class="bx-global-search__group-label" role="presentation">{name}</div> : null}
        {commands.map((command, index) => this.renderOption(command, first + index))}
      </div>
    );
  }

  private renderField(count: number) {
    return (
      <div class="bx-command-palette__field">
        <Icon name="search" class="bx-global-search__icon" />
        <input part="input" id="input" class="bx-global-search__input" type="text" value={this._query} placeholder={this.placeholder} autocomplete="off"
          aria-label={this.label} role="combobox" aria-expanded={count > 0 ? 'true' : 'false'} aria-controls="list" aria-autocomplete="list"
          aria-activedescendant={count > 0 ? `option-${this._active}` : undefined} onInput={this.handleInput} onKeyDown={this.handleInputKeydown} />
        <button part="close-button" id="close" class="bx-modal-dialog__close" type="button" aria-label="Close" onClick={() => this.closeFor('close-button')}>
          <Icon name="close" class="bx-modal-dialog__close-icon" />
        </button>
      </div>
    );
  }

  render() {
    const groups = matchingGroups(this.commands, this._query);
    const count = groups.reduce((total, group) => total + group.commands.length, 0);
    const status = count > 0 ? `${count} ${count === 1 ? 'command' : 'commands'} available` : this.noResultsText;
    return (
      <dialog part="dialog" class="bx-modal-dialog bx-command-palette" aria-label={this.label} onCancel={this.handleCancel} onKeyDown={this.handleKeydown}>
        <div class="bx-modal-dialog__frame bx-command-palette__frame" onPointerDown={this.handleBackdrop}>
          <div part="surface" class="bx-modal-dialog__surface bx-command-palette__surface" onMouseDown={this.keepFocus}>
            {this.renderField(count)}
            <div part="list" id="list" class="bx-command-palette__list" role="listbox" aria-label={this.label} hidden={count === 0}>{groups.map((group) => this.renderGroup(group))}</div>
            {count > 0 ? null : <p class="bx-global-search__empty">{this.noResultsText}</p>}
            <div class="bx-visually-hidden-text" role="status">{this.open ? status : ''}</div>
          </div>
        </div>
      </dialog>
    );
  }
}
