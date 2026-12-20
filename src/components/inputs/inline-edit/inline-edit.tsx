// Inline edit shows one value and lets a user change it where it is shown. It renders the inline edit inside its shadow root.
import { Component, Element, Method, Prop, State, Watch, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { textOf } from '../../../shared/language/language';

const CLASS: Record<string, string> = { 'table-cell': 'cell', 'key-value-row': 'row', heading: 'heading' };

// The editor that has unsaved text. Only one editor is open at a time, and the page asks before it closes with unsaved text.
let active: CfInlineEdit | null = null;
const claim = (edit: CfInlineEdit): void => {
  active = edit;
};
let guarded = false;
const guard = (event: BeforeUnloadEvent): void => {
  if (active?.dirty) {
    event.preventDefault();
    event.returnValue = '';
  }
};

// Waits until a Stencil element has drawn itself.
const ready = async (element: Element): Promise<void> => {
  const whenReady: unknown = Reflect.get(element, 'componentOnReady');
  if (typeof whenReady === 'function') {
    await whenReady.call(element);
  }
};

/**
 * Inline edit shows one value and lets a user change it where it is shown. The value, the field name, and the row name
 * are attributes. The control that changes the value is the content of the `editor` slot. The element opens and closes
 * the editor, saves on Enter, cancels on Escape, and moves focus. The page applies the rule of the field: it listens
 * for `cf-save`, then sets `error`, `saving`, `value`, and `editing`.
 *
 * @slot editor - One `cf-text-input` or `cf-select`. The element sets its label, error, and read-only state. Its own
 *   `value` is the text the editor starts with.
 * @fires cf-save - The user chose Save or pressed Enter in the editor. `detail.value` is the text in the editor.
 * @fires cf-cancel - The user chose Cancel or pressed Escape. The element has closed the editor and restored the text.
 * @part base - The row that holds the value and the edit action.
 * @part value - The value in read mode.
 * @part edit-action - The button that opens the editor.
 * @part note - The line that says who can edit, when the user may not.
 * @part form - The edit mode row that holds the editor, Save, and Cancel.
 * @part editor - The region that holds the editor slot.
 * @part save - The Save button.
 * @part cancel - The Cancel button.
 * @part status - The visually hidden line that announces a saved value.
 */
@Component({
  tag: 'cf-inline-edit',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../text-styles/page-title/page-title.css',
    'inline-edit.css',
    'inline-edit.host.css',
  ],
  shadow: true,
})
export class CfInlineEdit {
  @Element() host!: HTMLElement;

  /** Where the value sits: table-cell, key-value-row, or heading. */
  @Prop({ reflect: true }) variant: 'table-cell' | 'key-value-row' | 'heading' = 'table-cell';
  /** The name of the field, used in the labels of the button and the editor. */
  @Prop() fieldLabel = '';
  /** The name of the row the value belongs to, added to the labels of the button and the editor. */
  @Prop() rowName = '';
  /** The current value. */
  @Prop() value = '';
  /** Whether the reader may edit the value. With false, the note shows in place of the edit action. */
  @Prop({ reflect: true }) canEdit = true;
  /** Shows the editor in place of the value. */
  @Prop({ reflect: true, mutable: true }) editing = false;
  /** A line that says who can edit, shown when the reader cannot. */
  @Prop() note = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** States the problem and the fix. Makes the field invalid. */
  @Prop({ mutable: true }) error = '';
  /** Shows that the value is being saved and blocks the editor. */
  @Prop({ reflect: true }) saving = false;

  @State() announcement = '';
  /** The user chose Save or pressed Enter in the editor. `detail.value` is the text in the editor. */
  @Event({ eventName: 'cf-save', bubbles: true, composed: true, cancelable: false }) cfSave!: EventEmitter<{ value: string }>;
  /** The user chose Cancel or pressed Escape. The element has closed the editor and restored the text. */
  @Event({ eventName: 'cf-cancel', bubbles: true, composed: true, cancelable: false }) cfCancel!: EventEmitter<void>;

  private original = '';
  private cancelled = false;
  private editingChanged = false;
  private errorChanged = false;

  connectedCallback(): void {
    if (!guarded) {
      guarded = true;
      window.addEventListener('beforeunload', guard);
    }
  }

  disconnectedCallback(): void {
    if (active === this) {
      active = null;
    }
  }

  // The control in the editor slot.
  get editor(): Element | null {
    return this.host.querySelector(':scope > [slot="editor"]');
  }

  // The text in the editor.
  get draft(): string {
    const editor = this.editor;
    const text: unknown = editor ? Reflect.get(editor, 'value') : '';
    return typeof text === 'string' ? text : '';
  }

  // True when the editor is open and its text differs from the saved text.
  get dirty(): boolean {
    return this.editing && this.draft !== this.original;
  }

  /** Opens the editor, when the reader may edit and it is not open already. */
  @Method()
  async open(): Promise<void> {
    this.openEditor();
  }

  /** Closes the editor and keeps the value as it was. */
  @Method()
  async cancel(): Promise<void> {
    this.cancelEditor();
  }

  /** Saves what the editor holds. */
  @Method()
  async save(): Promise<void> {
    this.saveEditor();
  }

  // The edit action opens the editor. A second editor with unsaved text asks the user to deal with the first one.
  private openEditor(): void {
    if (!this.canEdit || this.editing) {
      return;
    }
    if (active && active !== this && active.dirty) {
      active.error = textOf(this.host, 'saveOrCancelFirst', { field: active.fieldLabel.toLowerCase() });
      return;
    }
    this.editing = true;
  }

  private cancelEditor(): void {
    if (!this.editing || this.saving) {
      return;
    }
    this.cancelled = true;
    if (this.editor) {
      Reflect.set(this.editor, 'value', this.original);
    }
    this.error = '';
    this.editing = false;
    this.cfCancel.emit();
  }

  private saveEditor(): void {
    if (!this.editing || this.saving) {
      return;
    }
    this.cfSave.emit({ value: this.draft });
  }

  // Enter saves and Escape cancels. The listener runs before the editor sees the key, so Enter never submits a form
  // that holds this element.
  private readonly handleKey = (event: KeyboardEvent): void => {
    if (event.isComposing) {
      return;
    }
    if (event.key === 'Enter' && event.target === this.editor) {
      event.preventDefault();
      event.stopPropagation();
      this.saveEditor();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.cancelEditor();
    }
  };

  private readonly handleSubmit = (event: Event): void => {
    event.preventDefault();
    this.saveEditor();
  };

  // The editor takes its label, size, error, and read-only state from this element.
  private syncEditor(): void {
    const editor = this.editor;
    if (!editor) {
      return;
    }
    Reflect.set(
      editor,
      'label',
      this.fieldLabel && this.rowName ? textOf(this.host, 'fieldFor', { field: this.fieldLabel, row: this.rowName }) : this.fieldLabel,
    );
    Reflect.set(editor, 'hideLabel', true);
    Reflect.set(editor, 'error', this.error);
    if (Reflect.has(editor, 'readonly')) {
      Reflect.set(editor, 'readonly', this.saving);
    }
    if (Reflect.has(editor, 'size')) {
      Reflect.set(editor, 'size', this.variant === 'table-cell' ? 'sm' : 'md');
    }
  }

  // Focus goes to the edit action once its button has drawn its inner button.
  private async focusEditAction(): Promise<void> {
    const action = this.host.shadowRoot?.querySelector<HTMLElement>('[part="edit-action"]');
    if (!action) {
      return;
    }
    await ready(action);
    action.focus();
  }

  // Focus goes to the native control of the editor, and its text is selected.
  private async focusEditor(): Promise<void> {
    const editor = this.editor;
    if (!(editor instanceof HTMLElement)) {
      return;
    }
    await ready(editor);
    const control = editor.shadowRoot?.querySelector<HTMLElement>('#control') ?? editor;
    control.focus();
    if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
      control.select();
    }
  }

  @Watch('editing')
  onEditingChange(now: boolean, was: boolean): void {
    this.editingChanged = true;
    if (now && !was) {
      this.beginEditing();
    } else if (!now && was) {
      this.endEditing();
    }
  }

  @Watch('error')
  onErrorChange(): void {
    this.errorChanged = true;
  }

  private beginEditing(): void {
    this.original = this.draft;
    this.cancelled = false;
    this.announcement = '';
    claim(this);
  }

  private endEditing(): void {
    if (active === this) {
      active = null;
    }
    if (!this.cancelled) {
      this.announcement = textOf(this.host, 'fieldUpdated', { field: this.fieldLabel });
    }
  }

  componentWillLoad(): void {
    if (this.editing) {
      this.beginEditing();
    }
  }

  componentDidLoad(): void {
    if (this.editing) {
      void this.focusEditor();
    }
  }

  componentDidRender(): void {
    const editingChanged = this.editingChanged;
    const errorChanged = this.errorChanged;
    this.editingChanged = false;
    this.errorChanged = false;
    if (this.editing) {
      this.syncEditor();
    }
    if (editingChanged) {
      if (this.editing) {
        void this.focusEditor();
      } else {
        void this.focusEditAction();
      }
    } else if (errorChanged && this.error && this.editing) {
      void this.focusEditor();
    }
  }

  private renderValue() {
    if (this.variant === 'heading') {
      const Heading = headingTag(this.headingLevel, 1);
      return (
        <Heading part="value" class="cf-page-title cf-inline-edit__value">
          {this.value}
        </Heading>
      );
    }
    return (
      <span part="value" class="cf-inline-edit__value">
        {this.value}
      </span>
    );
  }

  private renderForm() {
    return (
      <form part="form" class="cf-inline-edit__form" noValidate onSubmit={this.handleSubmit} onKeyDownCapture={this.handleKey}>
        <div part="editor" class="cf-inline-edit__editor">
          <slot name="editor"></slot>
        </div>
        <cf-button
          part="save"
          class="cf-inline-edit__save"
          type="submit"
          size="sm"
          iconStart="check"
          label={textOf(this.host, 'save')}
          title={textOf(this.host, 'save')}
          loading={this.saving}
        ></cf-button>
        <cf-button
          part="cancel"
          class="cf-inline-edit__cancel"
          variant="secondary"
          size="sm"
          iconStart="close"
          label={textOf(this.host, 'cancel')}
          title={textOf(this.host, 'cancel')}
          disabled={this.saving}
          onClick={() => this.cancelEditor()}
        ></cf-button>
      </form>
    );
  }

  private renderBody() {
    if (!this.canEdit) {
      return [
        this.renderValue(),
        <p part="note" class="cf-inline-edit__note">
          {this.note}
        </p>,
      ];
    }
    if (this.editing) {
      return this.renderForm();
    }
    const label = textOf(this.host, this.rowName ? 'editFieldFor' : 'editField', { field: this.fieldLabel.toLowerCase(), row: this.rowName });
    return [
      this.renderValue(),
      <cf-button
        part="edit-action"
        class="cf-inline-edit__edit-action"
        variant="tertiary"
        size="sm"
        iconStart="edit"
        label={label}
        title={label}
        onClick={() => this.openEditor()}
      ></cf-button>,
    ];
  }

  render() {
    const classes = { 'cf-inline-edit': true, [`cf-inline-edit--${CLASS[this.variant] ?? 'cell'}`]: true };
    return [
      <div part="base" class={classes}>
        {this.renderBody()}
      </div>,
      <p part="status" class="cf-visually-hidden-text" role="status">
        {this.announcement || undefined}
      </p>,
    ];
  }
}
