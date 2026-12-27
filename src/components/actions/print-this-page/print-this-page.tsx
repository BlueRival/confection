// A button that opens the print window of the browser. It is a cf-button with an icon and a text of its own.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';
import type { ButtonShow, ButtonVariant, Size } from '../../../shared/setting-types';

/**
 * A button that opens the browser print dialog. It does not print itself. The page needs a print stylesheet.
 *
 * @fires cf-print - When the button is pressed, before the print dialog opens. Cancelable.
 * @part button - The `cf-button`.
 */
@Component({
  tag: 'cf-print-this-page',
  styleUrls: ['../../../shared/shadow-base.css', 'print-this-page.host.css'],
  shadow: { delegatesFocus: true },
})
export class CfPrintThisPage {
  @Element() host!: HTMLElement;

  /** What the button shows: both, icon, or label. With `show="icon"` the text is the accessible name and the text of a tooltip. */
  @Prop({ reflect: true }) show: ButtonShow = 'both';
  /** The icon of the button. */
  @Prop() iconStart: IconName = 'printer';
  /** The text of the button. Without it, the text `printPage` of the language of the page: "Print this page" in English. */
  @Prop() label?: string;
  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: ButtonVariant = 'secondary';
  /** The height of the button. */
  @Prop({ reflect: true }) size: Size = 'md';

  /** When the button is pressed, before the print dialog opens. Cancelable. */
  @Event({ eventName: 'cf-print', bubbles: true, composed: true, cancelable: true }) cfPrint!: EventEmitter<void>;

  private readonly handleClick = (): void => {
    if (!this.cfPrint.emit().defaultPrevented) {
      window.print();
    }
  };

  render() {
    return (
      <cf-button
        part="button"
        variant={this.variant}
        size={this.size}
        show={this.show}
        iconStart={this.iconStart}
        label={this.label ?? textOf(this.host, 'printPage')}
        onClick={this.handleClick}
      ></cf-button>
    );
  }
}
