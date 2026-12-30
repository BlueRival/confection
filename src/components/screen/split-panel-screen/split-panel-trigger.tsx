import { Component, Element, Prop, h, getElement } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

/**
 * The control in the main content of a split panel screen that opens the panel, such as a project name in a table. It
 * draws a button that looks like a link. Set `expanded` while the panel shows this record: the button then has
 * `aria-expanded="true"`, a bar at its start edge, and a heavier weight. The `action` is spoken after the name, such as
 * "Show details", and is not drawn.
 *
 * @slot - The name of the record.
 * @part base - The button.
 * @part hidden-text - The visually hidden text that says what the button does.
 */
@Component({
  tag: 'cf-split-panel-trigger',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'split-panel-screen.css',
    'split-panel-trigger.host.css',
  ],
  shadow: { delegatesFocus: true },
})
export class CfSplitPanelTrigger extends CfInteractive {
  @Element() host!: HTMLElement;

  /** Marks the trigger whose record the panel shows. */
  @Prop({ reflect: true }) expanded = false;
  /** The words read after the name of the trigger. Without it, the text `showDetails` of the language of the page: "Show details" in English. */
  @Prop() action?: string;

  render(): VNode {
    return (
      <button part="base" class="cf-split-panel-screen__trigger" type="button" aria-expanded={this.expanded ? 'true' : 'false'}>
        <slot></slot>
        <span part="hidden-text" class="cf-visually-hidden-text">
          . {this.action ?? textOf(getElement(this), 'showDetails')}
        </span>
      </button>
    );
  }
}
