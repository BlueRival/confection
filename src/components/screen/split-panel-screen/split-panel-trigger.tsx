import { Component, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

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
  tag: 'bx-split-panel-trigger',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'split-panel-screen.css', 'split-panel-trigger.host.css'],
  shadow: { delegatesFocus: true },
})
export class BxSplitPanelTrigger {
  /** Marks the trigger whose record the panel shows. */
  @Prop({ reflect: true }) expanded = false;
  /** The words read after the name of the trigger. */
  @Prop() action = 'Show details';

  render(): VNode {
    return <button part="base" class="bx-split-panel-screen__trigger" type="button" aria-expanded={this.expanded ? 'true' : 'false'}><slot></slot><span part="hidden-text" class="bx-visually-hidden-text">. {this.action}</span></button>;
  }
}
