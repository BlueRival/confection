// A search over every command of an application, in a dialog. The window has the look of the modal dialog, and the list that of the global search.
import { Component, Element, Event, Method, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { matchingGroups, showOverPage } from './command-palette.helpers';
import type { PaletteCommand, PaletteGroup } from './command-palette.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { commands: [] as PaletteCommand[] };

/**
 * A window that finds a command or a page by a few typed letters and runs it, without leaving the keyboard. Follows the Combobox pattern of the WAI-ARIA
 * Authoring Practices.
 *
 * Each command is `{ label, value, group, icon, description, keywords, href }`.
 *
 * @fires cf-select - The user chose a command. Cancelable. `detail.value` is its `value`, or its `label` when it has no value. Unless canceled, the page goes to its `href`.
 * @fires cf-close - The palette has closed. `detail.reason` is `select`, `escape`, `close-button`, `backdrop`, `hotkey`, or `method`.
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
  tag: 'cf-command-palette',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../overlays/modal-dialog/modal-dialog.css',
    '../global-search/global-search.css',
    'command-palette.css',
    'command-palette.host.css',
  ],
  shadow: true,
})
export class CfCommandPalette {
  @Element() host!: HTMLElement;

  /** Whether the palette is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The commands to find, as a list. */
  @Prop({ mutable: true }) commands: PaletteCommand[] = [];
  /** The accessible name of the window and of its field. Without it, the text `commands` of the language of the page: "Commands" in English. */
  @Prop() label?: string;
  /** Example text shown while the field is empty. Without it, the text `searchCommands` of the language of the page: "Search commands" in English. */
  @Prop() placeholder?: string;
  /** The text shown when no command matches. Without it, the text `noCommands` of the language of the page: "No commands found. Try another word." in English. */
  @Prop() noResultsText?: string;
  /** A letter that opens and closes the palette together with Ctrl, or Command on a Mac: `k`. Empty means the page opens it. */
  @Prop() hotkey = '';

  @State() _query = '';
  @State() _active = 0;
  /** The user chose a command. Cancelable. `detail.value` is its `value`, or its `label` when it has no value. Unless canceled, the page goes to its `href`. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: true }) cfSelect!: EventEmitter<{ value: string }>;
  /** The palette has closed. `detail.reason` is `select`, `escape`, `close-button`, `backdrop`, `hotkey`, or `method`. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<{ reason: string }>;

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
    if (!this.hotkey || !pressed) {
      return;
    }
    event.preventDefault();
    if (this.open) {
      this.closeFor('hotkey');
    } else {
      this.open = true;
    }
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
    if (this.open) {
      this.sync();
    }
  }

  disconnectedCallback(): void {
    document.removeEventListener('keydown', this.handleHotkey);
    this.release?.();
    this.release = null;
  }

  componentWillRender(): void {
    applyDefaults<CfCommandPalette>(this, DEFAULTS);
  }

  componentDidRender(): void {
    this.sync();
    if (this.open) {
      this.byId(`option-${this._active}`)?.scrollIntoView({ block: 'nearest' });
    }
  }

  private byId(id: string): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>(`#${id}`) ?? null;
  }

  // Brings the native dialog to the state of `open`.
  private sync(): void {
    const dialog = this.host.shadowRoot?.querySelector('dialog');
    if (!dialog || !this.host.isConnected || this.open === (this.release !== null)) {
      return;
    }
    if (this.open) {
      this.release = showOverPage(dialog);
      this.byId('input')?.focus();
      return;
    }
    this.release?.();
    this.release = null;
    this._query = '';
    this.cfClose.emit({ reason: this.reason });
    this.reason = 'method';
  }

  private closeFor(reason: string): void {
    this.reason = reason;
    this.open = false;
  }

  private choose(command: PaletteCommand | undefined): void {
    if (!command) {
      return;
    }
    this.closeFor('select');
    const proceed = !this.cfSelect.emit({ value: command.value ?? command.label }).defaultPrevented;
    if (proceed && command.href) {
      window.location.assign(command.href);
    }
  }

  private move(step: number, count: number): void {
    if (count > 0) {
      this._active = (this._active + step + count) % count;
    }
  }

  private readonly handleInput = (event: Event): void => {
    if (event.target instanceof HTMLInputElement) {
      this._query = event.target.value;
    }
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
    if (!action || event.isComposing) {
      return;
    }
    event.preventDefault();
    action();
  };

  // The field and the close button are the two stops of Tab, so Tab goes from each to the other, and never behind the window.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab') {
      return;
    }
    event.preventDefault();
    this.byId(this.host.shadowRoot?.activeElement?.id === 'input' ? 'close' : 'input')?.focus();
  };

  private readonly handleCancel = (event: Event): void => {
    event.preventDefault();
    this.closeFor('escape');
  };

  private readonly handleBackdrop = (event: PointerEvent): void => {
    if (event.target === event.currentTarget) {
      this.closeFor('backdrop');
    }
  };

  // A press on anything but the field leaves the focus where it is, so the next typed letter still reaches the field.
  private readonly keepFocus = (event: MouseEvent): void => {
    if (!(event.target instanceof HTMLInputElement)) {
      event.preventDefault();
    }
  };

  private renderOption(command: PaletteCommand, index: number) {
    return (
      <div
        part="option"
        id={`option-${index}`}
        role="option"
        aria-selected={index === this._active ? 'true' : 'false'}
        class="cf-global-search__option cf-command-palette__option"
        onClick={() => this.choose(command)}
      >
        {command.icon ? <Icon name={command.icon} class="cf-command-palette__option-icon" /> : null}
        <span class="cf-command-palette__option-text">
          <span class="cf-global-search__option-title">{command.label}</span>
          {command.description ? <span class="cf-global-search__option-detail">{command.description}</span> : null}
        </span>
      </div>
    );
  }

  private renderGroup({ name, first, commands }: PaletteGroup) {
    const id = `group-${first}`;
    return (
      <div part="group" class="cf-global-search__group" role="group" aria-labelledby={name ? id : undefined}>
        {name ? (
          <div id={id} class="cf-global-search__group-label" role="presentation">
            {name}
          </div>
        ) : null}
        {commands.map((command, index) => this.renderOption(command, first + index))}
      </div>
    );
  }

  private renderField(count: number) {
    return (
      <div class="cf-command-palette__field">
        <Icon name="search" class="cf-global-search__icon" />
        <input
          part="input"
          id="input"
          class="cf-global-search__input"
          type="text"
          value={this._query}
          placeholder={this.placeholder ?? textOf(this.host, 'searchCommands')}
          autocomplete="off"
          aria-label={this.label ?? textOf(this.host, 'commands')}
          role="combobox"
          aria-expanded={count > 0 ? 'true' : 'false'}
          aria-controls="list"
          aria-autocomplete="list"
          aria-activedescendant={count > 0 ? `option-${this._active}` : undefined}
          onInput={this.handleInput}
          onKeyDown={this.handleInputKeydown}
        />
        <button
          part="close-button"
          id="close"
          class="cf-modal-dialog__close"
          type="button"
          aria-label={textOf(this.host, 'close')}
          onClick={() => this.closeFor('close-button')}
        >
          <Icon name="close" class="cf-modal-dialog__close-icon" />
        </button>
      </div>
    );
  }

  render() {
    const groups = matchingGroups(this.commands, this._query);
    const count = groups.reduce((total, group) => total + group.commands.length, 0);
    const status = count > 0 ? textOf(this.host, 'commandsAvailable', { count }) : (this.noResultsText ?? textOf(this.host, 'noCommands'));
    return (
      <dialog
        part="dialog"
        class="cf-modal-dialog cf-command-palette"
        aria-label={this.label ?? textOf(this.host, 'commands')}
        onCancel={this.handleCancel}
        onKeyDown={this.handleKeydown}
      >
        <div class="cf-modal-dialog__frame cf-command-palette__frame" onPointerDown={this.handleBackdrop}>
          <div part="surface" class="cf-modal-dialog__surface cf-command-palette__surface" onMouseDown={this.keepFocus}>
            {this.renderField(count)}
            <div
              part="list"
              id="list"
              class="cf-command-palette__list"
              role="listbox"
              aria-label={this.label ?? textOf(this.host, 'commands')}
              hidden={count === 0}
            >
              {groups.map((group) => this.renderGroup(group))}
            </div>
            {count > 0 ? null : <p class="cf-global-search__empty">{this.noResultsText ?? textOf(this.host, 'noCommands')}</p>}
            <div class="cf-visually-hidden-text" role="status">
              {this.open ? status : ''}
            </div>
          </div>
        </div>
      </dialog>
    );
  }
}
