// A callout sets one message apart from the text around it. Its type gives the color, the icon and, for some types, the title. The message is any
// content between the tags.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';
import { SlotWatcher } from '../../../shared/slots';
import { colorOf, typeOf, watchTypes } from './callout.helpers';
import type { CalloutColor, CalloutVariant } from './callout.types';

const roleOf = (live: boolean, color: CalloutColor): string => {
  if (!live) {
    return 'note';
  }
  return color === 'error' ? 'alert' : 'status';
};

/**
 * A callout sets one message apart from the text around it. The `variant` attribute names its type, which gives the color, the icon and, for
 * `restricted` and `insight`, the title. The message between the tags is any content. An application defines types of its own with the function
 * `defineCallout`, and uses them by name on every page.
 *
 * @slot - The message: text, or any other components.
 * @slot actions - 1 or 2 links or buttons for the next step.
 * @part base - The callout surface.
 * @part icon - The icon.
 * @part title - The title text.
 * @part body - The message region.
 * @part actions - The actions row.
 */
@Component({
  tag: 'cf-callout',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'callout.css', 'callout.host.css'],
  shadow: true,
})
export class CfCallout {
  @Element() host!: HTMLElement;

  /** The type of callout: info, success, warning, error, neutral, brand, restricted, insight, or a name given to `defineCallout`. */
  @Prop({ reflect: true }) variant: CalloutVariant = 'info';
  /** The title. Without it the title of the type is shown, when the type has one. Set it to an empty text for no title. */
  @Prop() heading?: string;
  /** The color, in place of the color of the type: info, success, warning, error, neutral, brand, or a color of the chart palette from 1 to 8. */
  @Prop({ reflect: true }) color?: CalloutColor;
  /** The icon, in place of the icon of the type. */
  @Prop({ reflect: true }) icon?: IconName;
  /** Fills the callout with its color, for the one message a page leads with. */
  @Prop({ reflect: true }) strong = false;
  /** Draws only the line at the side, with no fill, no frame and no icon: for an aside in running text. It wins over `strong`. */
  @Prop({ reflect: true }) plain = false;
  /** Has a screen reader say the callout when it appears. Set it on a callout that a user action brings up. An error interrupts, any other waits. */
  @Prop({ reflect: true }) live = false;

  private readonly slots = new SlotWatcher(() => this.host);
  private unwatch?: () => void;

  connectedCallback(): void {
    this.slots.connect();
    this.unwatch = watchTypes(() => {
      forceUpdate(this.host);
    });
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.unwatch?.();
  }

  private renderContent(title: string) {
    return (
      <div class="cf-callout__content">
        {title ? (
          <p part="title" class="cf-callout__title" id="title">
            {title}
          </p>
        ) : null}
        {this.slots.has() ? (
          <div part="body" class={{ 'cf-callout__body': true, 'cf-callout__body--text': this.slots.hasText() }}>
            <slot></slot>
          </div>
        ) : null}
        {this.slots.has('actions') ? (
          <div part="actions" class="cf-callout__actions">
            <slot name="actions"></slot>
          </div>
        ) : null}
      </div>
    );
  }

  render() {
    const type = typeOf(this.variant);
    const color = colorOf(this.color ?? '') ?? type.color ?? 'info';
    const isNumber = typeof color === 'number';
    const title = this.heading ?? (type.heading === undefined ? '' : textOf(this.host, type.heading));
    const classes = {
      'cf-callout': true,
      [`cf-callout--${isNumber ? 'palette' : color}`]: color !== 'info',
      'cf-callout--strong': !this.plain && (this.strong || type.strong === true),
      'cf-callout--plain': this.plain,
    };
    return (
      <div
        part="base"
        class={classes}
        style={isNumber ? { '--_color': `var(--cf-color-dataviz-categorical-${color})` } : {}}
        role={roleOf(this.live, color)}
        aria-labelledby={title ? 'title' : undefined}
      >
        {this.plain ? null : <Icon name={this.icon ?? type.icon ?? 'info'} class="cf-callout__icon" />}
        {this.renderContent(title)}
      </div>
    );
  }
}
