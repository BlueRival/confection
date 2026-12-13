// Implements layouts/create-resource-flow/spec.md, spec version 0.2.0. Renders the css-elements create resource flow inside its shadow root.
import { Component, Element, Event, forceUpdate, Method, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { whenDrawn } from '../../../shared/drawn';
import { headingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';
import type { BreadcrumbLevel } from '../../navigation/breadcrumb/breadcrumb.types';
import { LIST_HREF, callMethod, isListLink, submitsOnEnter } from './create-resource-flow.helpers';

// The class of a slot element. The typing of a slot element has no `class`, so it is passed as a spread.
const FIELDS_SLOT = { class: 'bx-create-resource-flow__fields' };
const ERRORS_SLOT = { class: 'bx-create-resource-flow__errors' };

/**
 * A create resource flow takes the reader from the primary button of a list, through a form, to the new item in the
 * list. The list is the content between the tags, normally a `bx-data-table`. The tag draws the page header with the
 * create button, the count line, and the form. The form opens in a modal dialog (`form="modal"`, for 3 fields or fewer)
 * or in its own page that replaces the list (`form="page"`). The element owns which of the two views shows, opens and
 * closes the form, moves focus to the form and back to the create button, and tells the page what the reader did. The
 * fields are the content of the `fields` slot. The page checks the answers when `bx-submit` fires, sets the errors on
 * its fields and in the `errors` slot, and on success updates the list and calls `close()`.
 *
 * @slot - The list of existing items, normally a `bx-data-table`. It shows in the `list` view.
 * @slot fields - The fields of the form: `bx-text-input`, `bx-select`, `bx-textarea`, or `bx-radio-group` tags.
 * @slot errors - The `bx-error-summary` and the failure `bx-alert-banner`, shown above the fields.
 * @fires bx-open - The form opened, because the reader pressed the create button or the page called `open()`.
 * @fires bx-close - The form closed, because the reader cancelled or the page called `close()`.
 * @fires bx-cancel - The reader pressed Cancel, the close button of the modal, Escape, or the list level of the
 *   breadcrumb. Cancelable. Cancel it to keep the form open, for example to ask "Discard this service account?", and
 *   call `close()` when the reader agrees.
 * @fires bx-submit - The reader pressed the create button or pressed Enter in a field. The page reads its fields.
 * @part base - The flow.
 * @part header - The page header of the list view.
 * @part primary-button - The button that opens the form, at the end of the page header.
 * @part count - The line that counts the items of the list.
 * @part list - The region of the list.
 * @part status - The polite status line that announces what was created.
 * @part dialog - The modal dialog of the `modal` form.
 * @part breadcrumb - The breadcrumb of the `page` form.
 * @part form-header - The page header of the `page` form.
 * @part form - The form element of the `page` form.
 * @part actions - The row of the Cancel and create buttons of the `page` form.
 * @part cancel-button - The Cancel button.
 * @part submit-button - The button that creates the item.
 */
@Component({
  tag: 'bx-create-resource-flow',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'create-resource-flow.css',
    '../../text-styles/section-heading/section-heading.css', 'create-resource-flow.host.css',
  ],
  shadow: true,
})
export class BxCreateResourceFlow {
  @Element() host!: HTMLElement;

  /** The form opened, because the reader pressed the create button or the page called `open()`. */
  @Event({ eventName: 'bx-open', bubbles: true, composed: true, cancelable: false }) bxOpen!: EventEmitter<void>;
  /** The form closed, because the reader cancelled or the page called `close()`. */
  @Event({ eventName: 'bx-close', bubbles: true, composed: true, cancelable: false }) bxClose!: EventEmitter<void>;
  /** The reader pressed Cancel, the close button of the modal, Escape, or the list level of the breadcrumb. Cancelable. Cancel it to keep the form open, for example to ask "Discard this service account?", and call `close()` when the reader agrees. */
  @Event({ eventName: 'bx-cancel', bubbles: true, composed: true, cancelable: true }) bxCancel!: EventEmitter<void>;
  /** The reader pressed the create button or pressed Enter in a field. The page reads its fields. */
  @Event({ eventName: 'bx-submit', bubbles: true, composed: true, cancelable: false }) bxSubmit!: EventEmitter<void>;

  /** Where the form opens: modal or page. */
  @Prop({ reflect: true }) form: 'modal' | 'page' = 'modal';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The opening sentence under the title. */
  @Prop() lead = '';
  /** The text of the button that creates the item, and the title of the form. */
  @Prop() createLabel = 'Create';
  /** The text of the button that cancels the form. */
  @Prop() cancelLabel = 'Cancel';
  /** The name of the list in the breadcrumb of the form page. */
  @Prop() listLabel = '';
  /** The text that states how many results there are. */
  @Prop() countText = '';
  /** The view that is shown: list or form. */
  @Prop({ reflect: true, mutable: true }) view: 'list' | 'form' = 'list';
  /** Shows the create button of the form in its loading state while the page sends the data. */
  @Prop({ reflect: true }) busy = false;
  /** A message announced to screen readers politely, such as "Budget alert created. The list has 4 budget alerts." */
  @Prop() status = '';
  /** The levels of the breadcrumb before the list, each with a text and an address. The list and the form follow. */
  @Prop({ mutable: true }) trail: BreadcrumbLevel[] = [];

  private readonly slots = new SlotWatcher(() => this.host);
  // Callers that wait for the next draw to be done.
  private drawWaiters: (() => void)[] = [];

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentDidRender(): void {
    const waiters = this.drawWaiters;
    this.drawWaiters = [];
    waiters.forEach((done) => done());
  }

  // Resolves when the next draw is done. A draw is asked for, so it happens even when nothing else changed.
  private nextDraw(): Promise<void> {
    return new Promise((resolve) => {
      this.drawWaiters.push(resolve);
      forceUpdate(this.host);
    });
  }

  /** Opens the form. A modal opens as a dialog, and a page form replaces the list and takes focus on its heading. */
  @Method()
  async open(): Promise<void> {
    this.openForm();
  }

  /** Closes the form, shows the list, and returns focus to the create button. It resolves when focus has moved. */
  @Method()
  async close(): Promise<void> {
    await this.closeForm();
  }

  private openForm(): void {
    if (this.view === 'form') return;
    this.view = 'form';
    this.bxOpen.emit();
    if (this.form === 'page') void this.focusFormHeading();
  }

  private async closeForm(): Promise<void> {
    if (this.view !== 'form') return;
    this.view = 'list';
    this.bxClose.emit();
    await this.nextDraw();
    const button = this.host.shadowRoot?.querySelector('[part="primary-button"]');
    if (button instanceof HTMLElement) button.focus();
  }

  private async focusFormHeading(): Promise<void> {
    await this.nextDraw();
    const header = this.host.shadowRoot?.querySelector('[part="form-header"]');
    if (header) await whenDrawn(header);
    const title = header?.shadowRoot?.querySelector('[part="title"]');
    if (!(title instanceof HTMLElement)) return;
    title.tabIndex = -1;
    title.focus();
  }

  // The page may cancel this event to keep the form open. A modal that the reader already closed opens again.
  private requestCancel(fromDialog = false): void {
    const proceed = !this.bxCancel.emit().defaultPrevented;
    if (proceed) void this.closeForm();
    else if (fromDialog) callMethod(this.host.shadowRoot?.querySelector('[part="dialog"]'), 'show');
  }

  private submit(): void {
    if (this.busy) return;
    this.bxSubmit.emit();
  }

  private readonly handleOpen = (): void => this.openForm();
  private readonly handleCancel = (): void => this.requestCancel();
  private readonly handleSubmitClick = (): void => this.submit();

  private readonly handleSubmit = (event: Event): void => {
    event.preventDefault();
    this.submit();
  };

  // The fields are slotted, so the form does not own them and does not submit on Enter by itself.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (!submitsOnEnter(event)) return;
    event.preventDefault();
    this.submit();
  };

  // The modal tells when it opened and closed. Those events are not the flow's, so they stop here.
  private readonly handleDialogOpen = (event: Event): void => {
    event.stopPropagation();
  };

  // The reader closed the modal with Escape, the backdrop, or its close button. A close by `close()` arrives with the
  // view already on the list.
  private readonly handleDialogClose = (event: Event): void => {
    event.stopPropagation();
    if (this.view === 'form') this.requestCancel(true);
  };

  private readonly handleBreadcrumbClick = (event: Event): void => {
    if (!isListLink(event)) return;
    event.preventDefault();
    this.requestCancel();
  };

  private renderList(): VNode[] {
    const CountTitle = headingTag(Math.min(6, Number(this.headingLevel) + 1), 2);
    return [
      <bx-page-header part="header" eyebrow={this.eyebrow || undefined} heading={this.heading} heading-level={this.headingLevel} lead={this.lead || undefined}>
        <bx-button slot="actions" part="primary-button" iconStart="plus" onClick={this.handleOpen}>{this.createLabel}</bx-button>
      </bx-page-header>,
      this.countText ? <CountTitle part="count" class="bx-section-heading">{this.countText}</CountTitle> : null,
      this.slots.has() ? <div part="list" class="bx-create-resource-flow__list"><slot></slot></div> : null,
    ];
  }

  private renderPageForm(): VNode[] {
    // The last level has no address. The breadcrumb takes an empty one for none.
    const trail: BreadcrumbLevel[] = [...(this.trail ?? []), { text: this.listLabel || this.heading, href: LIST_HREF }, { text: this.createLabel }];
    return [
      <bx-breadcrumb part="breadcrumb" trail={trail} onClick={this.handleBreadcrumbClick}></bx-breadcrumb>,
      <bx-page-header part="form-header" eyebrow={this.eyebrow || undefined} heading={this.createLabel} heading-level={this.headingLevel}></bx-page-header>,
      <form part="form" class="bx-create-resource-flow__form" noValidate onSubmit={this.handleSubmit} onKeyDown={this.handleKeydown}>
        <slot name="errors"></slot>
        <slot name="fields" {...FIELDS_SLOT}></slot>
        <div part="actions" class="bx-create-resource-flow__actions">
          <bx-button part="cancel-button" variant="tertiary" onClick={this.handleCancel}>{this.cancelLabel}</bx-button>
          <bx-button part="submit-button" type="submit" loading={this.busy}>{this.createLabel}</bx-button>
        </div>
      </form>,
    ];
  }

  // The slots sit directly in the dialog, with no form element around them, so the dialog finds the fields to focus
  // and to keep focus inside. The footer button submits for the dialog.
  private renderModal(): VNode {
    return (
      <bx-modal-dialog part="dialog" heading={this.createLabel} size="md" open={this.view === 'form'}
        onBx-open={this.handleDialogOpen} onBx-close={this.handleDialogClose} onKeyDown={this.handleKeydown}>
        <slot name="errors" {...ERRORS_SLOT}></slot>
        <slot name="fields" {...FIELDS_SLOT}></slot>
        <bx-button slot="footer" part="cancel-button" variant="tertiary" onClick={this.handleCancel}>{this.cancelLabel}</bx-button>
        <bx-button slot="footer" part="submit-button" loading={this.busy} onClick={this.handleSubmitClick}>{this.createLabel}</bx-button>
      </bx-modal-dialog>
    );
  }

  render(): VNode {
    const pageForm = this.form === 'page' && this.view === 'form';
    return (
      <div part="base" class="bx-create-resource-flow">
        {pageForm ? this.renderPageForm() : this.renderList()}
        {this.form === 'page' ? null : this.renderModal()}
        <p part="status" class="bx-visually-hidden-text" role="status" aria-live="polite">{this.status}</p>
      </div>
    );
  }
}
