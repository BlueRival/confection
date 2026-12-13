// Implements components/export-button/spec.md, spec version 0.1.0. Renders the css-elements button and the split-button
// menu inside its shadow root. The consumer produces the file.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { announce } from '../../../shared/live-region-announcer/live-region-announcer.helpers';
import { BxMenuButtonBase } from '../../../shared/split-button/split-button-base';
import type { MenuItem } from '../../../shared/split-button/split-button.types';
import type { ExportFormat } from './export-button.types';
import type { MenuButtonVariant } from '../../../shared/setting-types';

const LABELS: Readonly<Record<string, string>> = { csv: 'CSV (.csv)', xlsx: 'Spreadsheet (.xlsx)', pdf: 'PDF (.pdf)' };
const labelOf = (format: string | undefined): string => LABELS[String(format)] ?? String(format).toUpperCase();

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { formats: ['csv', 'xlsx', 'pdf'] as ExportFormat[] };

/**
 * A button that asks for the current view as a file. With several `formats` it opens a menu of formats; with one it is a
 * plain button. The component does not create the file: the consumer listens for `bx-export`, produces the file, and
 * sets `loading` while it works.
 *
 * @fires bx-export - When the user chooses a format. `detail.format` is the format, such as `csv`.
 * @part container - The wrapper that the menu is positioned against.
 * @part trigger - The button.
 * @part menu - The raised list of formats.
 * @part item - One format.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-export-button',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../button/button.css',
    '../split-button/split-button.css', 'export-button.css', 'export-button.host.css',
  ],
  shadow: true,
})
export class BxExportButton extends BxMenuButtonBase {
  @Element() host!: HTMLElement;

  /** How much the button stands out. */
  @Prop({ reflect: true }) override variant: MenuButtonVariant = 'secondary';
  /** The file formats offered, such as csv, xlsx, or pdf. With one format the button has no menu. */
  @Prop({ mutable: true }) formats: ExportFormat[] = [...DEFAULTS.formats];
  /** The text of the button. */
  @Prop() label = 'Export';

  /** When the user chooses a format. `detail.format` is the format, such as `csv`. */
  @Event({ eventName: 'bx-export', bubbles: true, composed: true, cancelable: false }) bxExport!: EventEmitter<{ format: string | undefined }>;

  private wasLoading: boolean | null = null;

  override componentWillRender(): void {
    super.componentWillRender();
    applyDefaults<BxExportButton>(this, DEFAULTS);
  }

  // The announcement is made when `loading` turns on after the first render.
  override componentDidRender(): void {
    super.componentDidRender();
    const before = this.wasLoading;
    this.wasLoading = this.loading;
    if (this.loading && before === false) announce('Preparing export');
  }

  protected override entries(): MenuItem[] {
    return this.formats.map((f) => (typeof f === 'string' ? { value: f, label: labelOf(f) } : { label: labelOf(f.value), ...f }));
  }

  protected override select(item: MenuItem): void {
    this.bxExport.emit({ format: item.value });
  }

  // With one format the button exports at once.
  protected override handleTriggerClick(event: Event): void {
    const entries = this.entries();
    const [only] = entries;
    if (entries.length > 1) {
      super.handleTriggerClick(event);
      return;
    }
    event.stopPropagation();
    if (!this.disabled && !this.loading && only) this.select(only);
  }

  render() {
    const entries = this.entries();
    const multiple = entries.length > 1;
    const single = entries[0];
    const classes = {
      'bx-button': true,
      [`bx-button--${this.variant}`]: true,
      'bx-button--sm': this.size === 'sm',
      'bx-button--lg': this.size === 'lg',
      'bx-button--loading': this.loading,
      'bx-export-button--busy': this.loading,
    };
    const wrapper = {
      'bx-split-button': true,
      'bx-export-button': true,
      'bx-split-button--open': this.open,
      'bx-export-button--open': this.open,
      'bx-split-button--above': this._above,
      'bx-split-button--end': this._end,
    };
    const text = multiple || !single ? this.label : `${this.label} ${labelOf(single.value).replace(/ \(.*\)$/, '')}`;
    return (
      <div part="container" class={wrapper} onFocusout={this.handleFocusout}>
        <button part="trigger" id="toggle" type="button" class={classes} disabled={this.disabled}
          aria-disabled={this.loading ? 'true' : undefined} aria-busy={this.loading ? 'true' : undefined}
          aria-haspopup={multiple ? 'menu' : undefined} aria-expanded={multiple ? (this.open ? 'true' : 'false') : undefined}
          aria-controls={multiple ? this.menuId() : undefined}
          onClick={this.onTriggerClick} onKeyDown={multiple ? this.onTriggerKeydown : undefined}>
          {this.loading ? <span class="bx-button__spinner" aria-hidden="true"></span> : <Icon name="download" class="bx-button__icon" />}
          <span>{text}</span>
          {multiple ? <Icon name="chevron-down" class="bx-button__icon bx-export-button__chevron" /> : null}
          {this.loading ? <span class="bx-visually-hidden-text">Preparing export</span> : null}
        </button>
        {multiple ? this.renderMenu() : null}
      </div>
    );
  }
}
