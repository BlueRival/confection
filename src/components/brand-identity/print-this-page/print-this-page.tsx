// Implements components/print-this-page/spec.md, spec version 0.1.0. Renders the css-elements print this page button
// inside its shadow root.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';

/**
 * A button that opens the browser print dialog. It does not print itself. The page needs a print stylesheet.
 *
 * @fires bx-print - When the button is pressed, before the print dialog opens. Cancelable.
 * @part button - The native button.
 * @part icon - The icon.
 * @part label - The label text.
 */
@Component({
  tag: 'bx-print-this-page',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'print-this-page.css', 'print-this-page.host.css'],
  shadow: { delegatesFocus: true },
})
export class BxPrintThisPage {
  @Element() host!: HTMLElement;

  /** The text of the button. */
  @Prop() label = 'Print this page';

  /** When the button is pressed, before the print dialog opens. Cancelable. */
  @Event({ eventName: 'bx-print', bubbles: true, composed: true, cancelable: true }) bxPrint!: EventEmitter<void>;

  // Opens the print dialog.
  private print(): void {
    window.print();
  }

  private readonly handleClick = (): void => {
    const proceed = !this.bxPrint.emit().defaultPrevented;
    if (proceed) this.print();
  };

  render() {
    return (
      <button part="button" class="bx-print-this-page" type="button" onClick={this.handleClick}>
        <Icon name="printer" class="bx-print-this-page__icon" />
        <span part="label" class="bx-print-this-page__label">{this.label}</span>
      </button>
    );
  }
}
