// A control that attaches one or more files. It renders the form field, file upload, and button inside its shadow root.
import { AttachInternals, Component, Element, Method, Prop, State, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import { Icon } from '../../../shared/icon/icon';
import { MB, articleFor, list, sameFile, sizeText, typeName } from './file-upload.helpers';
import type { FileEntry } from './file-upload.types';
import { readerOf, textOf } from '../../../shared/language/language';
import type { FormValue } from '../../../shared/form-state';
import type { NativeControl } from '../../../shared/field';
import { targetOf } from '../../../shared/event-target';
import type { FieldAnswer } from '../../../shared/field.types';

/**
 * A control that attaches one or more files. A drop zone holds the native file button. Each chosen file is listed with
 * its size, a Remove button, and an error when its type or size is not accepted. Only files with no error submit.
 *
 * @fires change - When a file is added or removed.
 * @part field - The block around the label, hint, error, drop zone, and file list.
 * @part zone - The drop zone.
 * @part input - The native file input.
 * @part limits - The line that states the accepted types and the size limit.
 * @part list - The list of chosen files.
 * @part file - One chosen file.
 * @part remove - The Remove button of a file.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-file-upload',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-message/inline-message.css',
    '../../actions/button/button.css',
    'file-upload.css',
    'file-upload.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfFileUpload extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The accepted file types, as a comma-separated list of extensions such as .pdf and types such as image/png. */
  @Prop() accept = '';
  /** Lets the user choose more than one file. */
  @Prop({ reflect: true }) multiple = false;
  /** The size limit of one file, in megabytes. 0 means no limit. */
  @Prop() maxSize = 0;

  @State() entries: FileEntry[] = [];
  @State() dragging = false;
  @State() announcement = '';

  private nextId = 0;

  /** The files with no error, in the order they were added. The control sets it; read it, do not set it. */
  @Prop({ mutable: true }) files: File[] = [];

  @Watch('entries')
  entriesChanged(): void {
    this.files = this.entries.filter((e) => !e.error).map((e) => e.file);
  }

  private get tokens(): string[] {
    return (this.accept ?? '')
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
  }

  private get typeNames(): string[] {
    return [...new Set(this.tokens.map(typeName))];
  }

  private get limitsText(): string {
    const parts: string[] = [];
    const names = this.typeNames;
    if (names.length) {
      parts.push(list(names, readerOf(this.host)));
    }
    if (this.maxSize) {
      parts.push(textOf(this.host, this.multiple ? 'upToSizeEach' : 'upToSize', { size: this.maxSize }));
    }
    return parts.join('. ') + (parts.length ? '.' : '');
  }

  private accepts(file: File): boolean {
    const tokens = this.tokens;
    if (!tokens.length) {
      return true;
    }
    const name = file.name.toLowerCase();
    return tokens.some((t) => {
      if (t.startsWith('.')) {
        return name.endsWith(t);
      }
      return t.endsWith('/*') ? file.type.startsWith(t.slice(0, -1)) : file.type === t;
    });
  }

  private problemOf(file: File): string {
    if (!this.accepts(file)) {
      const names = this.typeNames;
      return textOf(this.host, 'typeNotAccepted', { article: articleFor(names[0] ?? ''), types: list(names, readerOf(this.host)) });
    }
    if (this.maxSize && file.size > this.maxSize * MB) {
      return textOf(this.host, 'fileTooLarge', { size: sizeText(file.size, readerOf(this.host)), limit: this.maxSize });
    }
    return '';
  }

  /** Adds files, as if the user had chosen or dropped them. A single-file control keeps the newest file. */
  @Method()
  async addFiles(incoming: File[]): Promise<void> {
    this.addChosen(incoming);
  }

  // Adds files from the picker or a drop. A single-file control keeps the newest file.
  private addChosen(incoming: File[]): void {
    if (this.disabled || !incoming.length) {
      return;
    }
    const notes: string[] = [];
    let files = [...incoming];
    if (!this.multiple && files.length > 1) {
      files = files.slice(0, 1);
      notes.push('Only one file can be added. The first file was kept.');
    }
    const entries = this.multiple ? [...this.entries] : [];
    for (const file of files) {
      if (entries.some((e) => sameFile(e.file, file))) {
        continue;
      }
      const error = this.problemOf(file);
      entries.push({ id: this.nextId++, file, error });
      notes.push(error ? textOf(this.host, 'fileAddedWithError', { name: file.name, error }) : textOf(this.host, 'fileAdded', { name: file.name }));
    }
    this.entries = entries;
    // Each note is whole sentences, with its period.
    this.announcement = notes.join(' ');
    this.commit();
  }

  // Not named remove: that is the method every element has to take itself off the page.
  private removeFile(entry: FileEntry): void {
    this.entries = this.entries.filter((e) => e.id !== entry.id);
    this.announcement = textOf(this.host, 'nameRemoved', { name: entry.file.name });
    this.commit();
    this.control?.focus();
  }

  private commit(): void {
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Every file with no error submits under the control's name.
  protected override get answer(): FieldAnswer {
    return { value: this.files.map(({ name }) => name) };
  }

  override get formValue(): FormData | null {
    if (!this.name) {
      return null;
    }
    const data = new FormData();
    for (const file of this.files) {
      data.append(this.name, file, file.name);
    }
    return data;
  }

  override formResetCallback(): void {
    this.entries = [];
    this.announcement = '';
  }

  // The files that the browser kept, which are the ones that had no error.
  override formStateRestoreCallback(state: FormValue): void {
    if (!(state instanceof FormData)) {
      return;
    }
    const files = [...state.values()].filter((entry): entry is File => entry instanceof File);
    this.entries = files.map((file) => ({ id: this.nextId++, file, error: this.problemOf(file) }));
  }

  protected override copyValidity(control: NativeControl): void {
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (this.entries.some((e) => e.error)) {
      this.internals.setValidity({ customError: true }, textOf(this.host, 'removeFilesWithErrors'), control);
    } else if (this.required && !this.entries.length) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, this.multiple ? 'chooseAtLeastOneFile' : 'chooseAFile'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  private readonly handlePick = (event: Event): void => {
    const input = targetOf(event, HTMLInputElement);
    this.addChosen([...(input.files ?? [])]);
    // The list holds the files, so the native input starts empty and the same file can be picked again.
    input.value = '';
  };

  private readonly handleDragEnter = (event: DragEvent): void => {
    if (this.disabled || !event.dataTransfer?.types?.includes('Files')) {
      return;
    }
    event.preventDefault();
    this.dragging = true;
  };

  private readonly handleDragOver = (event: DragEvent): void => {
    if (this.disabled) {
      return;
    }
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy';
    }
  };

  private readonly handleDragLeave = (event: DragEvent): void => {
    const zone = event.currentTarget;
    const next = event.relatedTarget;
    if (!(zone instanceof Node && next instanceof Node && zone.contains(next))) {
      this.dragging = false;
    }
  };

  private readonly handleDrop = (event: DragEvent): void => {
    event.preventDefault();
    this.dragging = false;
    this.addChosen([...(event.dataTransfer?.files ?? [])]);
  };

  private renderFile(entry: FileEntry): VNode {
    const name = entry.file.name;
    return (
      <li key={entry.id} part="file" class={{ 'cf-file-upload__file': true, 'cf-file-upload__file--error': Boolean(entry.error) }}>
        <Icon name="document" class="cf-file-upload__file-icon" />
        <div class="cf-file-upload__file-text">
          <span class="cf-file-upload__file-name">{name}</span>
          <span class="cf-file-upload__file-size">{sizeText(entry.file.size, readerOf(this.host))}</span>
        </div>
        <button
          part="remove"
          type="button"
          class="cf-button cf-button--tertiary cf-button--sm cf-file-upload__remove"
          disabled={this.disabled}
          onClick={() => this.removeFile(entry)}
        >
          <span>
            {textOf(this.host, 'remove')}
            <span class="cf-visually-hidden-text"> {name}</span>
          </span>
        </button>
        {entry.error ? (
          <p role="paragraph" class="cf-inline-message cf-inline-message--error cf-inline-message--plain cf-file-upload__file-error">
            <Icon name="error" class="cf-inline-message__icon" />
            <span class="cf-visually-hidden-text">{textOf(this.host, 'errorBefore')}</span>
            {entry.error}
          </p>
        ) : null}
      </li>
    );
  }

  private renderZone(): VNode {
    const limits = this.limitsText;
    const zone = {
      'cf-file-upload__zone': true,
      'cf-file-upload__zone--dragging': this.dragging,
      'cf-file-upload__zone--disabled': this.disabled,
      'cf-file-upload__zone--error': Boolean(this.error),
    };
    const multiple = this.multiple ? 'Drag and drop files here, or' : 'Drag and drop a file here, or';
    return (
      <div
        part="zone"
        class={zone}
        onDragEnter={this.handleDragEnter}
        onDragOver={this.handleDragOver}
        onDragLeave={this.handleDragLeave}
        onDrop={this.handleDrop}
      >
        <Icon name="upload" class="cf-file-upload__icon" />
        <p class="cf-file-upload__prompt">{this.dragging ? textOf(this.host, 'dropFiles') : multiple}</p>
        <input
          part="input"
          id="control"
          class="cf-file-upload__input"
          type="file"
          multiple={this.multiple}
          accept={this.accept || undefined}
          disabled={this.disabled}
          aria-invalid={this.shownError ? 'true' : undefined}
          aria-describedby={this.describedBy}
          onChange={this.handlePick}
        />
        {limits ? (
          <p part="limits" class="cf-file-upload__limits">
            {limits}
          </p>
        ) : null}
      </div>
    );
  }

  render(): VNode {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderLabel()}
        {this.renderHint()}
        {this.renderError()}
        <div class="cf-file-upload">
          {this.renderZone()}
          {this.entries.length ? (
            <ul part="list" class="cf-file-upload__list" aria-label={textOf(this.host, 'chosenFiles')}>
              {this.entries.map((e) => this.renderFile(e))}
            </ul>
          ) : null}
          <p class="cf-visually-hidden-text" role="status">
            {this.announcement}
          </p>
        </div>
      </div>
    );
  }
}
