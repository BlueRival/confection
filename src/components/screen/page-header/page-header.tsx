// Implements layouts/app-shell/spec.md, spec version 0.2.0. The header of a screen, drawn with the css-elements app shell
// stylesheet. It is in a folder of its own, and the stylesheet of the app shell is referenced from there.
import { Component, Element, Prop, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';

/**
 * The header of a screen: an optional eyebrow, the page title, optional lead text, and the actions of the page. The
 * eyebrow, title, and lead are attributes. The actions are the content of the `actions` slot. The title is the `h1`
 * of the page unless `heading-level` says otherwise.
 *
 * @slot actions - The actions of the page. The first button is the primary action.
 * @part base - The header.
 * @part titles - The group of the eyebrow, the title, and the lead text.
 * @part eyebrow - The line above the title that names the service or the section.
 * @part title - The title, a heading.
 * @part lead - The lead text under the title.
 * @part actions - The region of the actions.
 */
@Component({
  tag: 'cf-page-header',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../app-shell/app-shell.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    '../../text-styles/page-title/page-title.css',
    '../../text-styles/body-text/body-text.css',
    'page-header.host.css',
  ],
  shadow: true,
})
export class CfPageHeader {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The opening sentence under the title. */
  @Prop() lead = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render() {
    const Title = headingTag(this.headingLevel, 1);
    return (
      <div part="base" class="cf-app-shell__page-header">
        <div part="titles" class="cf-app-shell__titles">
          {this.eyebrow ? (
            <p part="eyebrow" class="cf-eyebrow-label">
              {this.eyebrow}
            </p>
          ) : null}
          <Title part="title" class="cf-page-title">
            {this.heading}
          </Title>
          {this.lead ? (
            <p part="lead" class="cf-body-text">
              {this.lead}
            </p>
          ) : null}
        </div>
        {this.slots.has('actions') ? (
          <div part="actions" class="cf-app-shell__actions">
            <slot name="actions"></slot>
          </div>
        ) : null}
      </div>
    );
  }
}
