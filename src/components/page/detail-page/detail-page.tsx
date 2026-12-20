// Implements layouts/detail-page/spec.md, spec version 0.2.0. Renders the css-elements detail page inside its shadow root.
import { Component, Element, Prop, Watch, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { isSlot, SlotWatcher } from '../../../shared/slots';

const STATUS_VARIANTS = ['success', 'warning', 'error', 'info'];

/**
 * A detail page shows 1 record in full: a breadcrumb, a header with the name of the record, its status, and its
 * actions, a line of key facts, and the sections of the record in tabs. The eyebrow, the title, and the status are
 * attributes. The breadcrumb, the actions, the key facts, and the message about an action are the content of the slots.
 * The sections are a `cf-tabs` between the tags, with a `cf-tabs-panel` for each tab. The page keeps `tab` equal to the
 * selected tab, so a link on the page can open another tab by setting `tab`. A region with nothing in it is not drawn.
 *
 * @slot - The sections of the record: a `cf-tabs` with 1 `cf-tabs-panel` for each tab. Each panel holds `cf-detail-panel` tags.
 * @slot breadcrumb - The path to the record, a `cf-breadcrumb`.
 * @slot actions - The actions on the record: 1 primary action, then a `cf-dropdown-menu` for the rest.
 * @slot summary - The key facts under the header, a `cf-key-value-list` with `variant="inline"`.
 * @slot message - The result of an action, a `cf-alert-banner` that says it in 1 sentence.
 * @fires cf-tab-change - The reader chose a tab. It comes from the `cf-tabs`. The detail holds `index`, the number of the tab.
 * @part base - The page.
 * @part breadcrumb - The region of the breadcrumb.
 * @part header - The header.
 * @part titles - The group of the eyebrow and the title row.
 * @part eyebrow - The line above the title.
 * @part title-row - The row of the title and the status.
 * @part title - The title, a heading.
 * @part status - The status of the record, a status pill.
 * @part actions - The region of the actions.
 * @part summary - The region of the key facts.
 * @part message - The region of the message.
 * @part content - The region of the tabs.
 */
@Component({
  tag: 'cf-detail-page',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'detail-page.css',
    '../../screen/app-shell/app-shell.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    '../../text-styles/page-title/page-title.css',
    '../../status/status-pill/status-pill.css',
    'detail-page.host.css',
  ],
  shadow: true,
})
export class CfDetailPage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The words of the status beside the title. */
  @Prop() status = '';
  /** The tone of the status: success, warning, error, info, or neutral. */
  @Prop() statusVariant: 'success' | 'warning' | 'error' | 'info' | 'neutral' = 'neutral';
  /** The number of the selected tab, counted from 0. */
  @Prop({ reflect: true, mutable: true }) tab = 0;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentDidLoad(): void {
    this.syncTabs();
  }

  // The `cf-tabs` between the tags.
  private tabs(): Element | undefined {
    const slot = this.host.shadowRoot?.querySelector('slot:not([name])');
    return isSlot(slot) ? slot.assignedElements({ flatten: true }).find((el) => el.localName === 'cf-tabs') : undefined;
  }

  // The tabs show the tab that `tab` names.
  @Watch('tab')
  syncTabs(): void {
    const tabs = this.tabs();
    if (tabs && Reflect.get(tabs, 'selected') !== this.tab) {
      Reflect.set(tabs, 'selected', this.tab);
    }
  }

  private readonly handleSlotChange = (): void => {
    this.syncTabs();
  };

  // Only the tabs of this page set `tab`, not tabs that sit inside one of its panels.
  private readonly onTabChange = (event: CustomEvent<{ index: number }>): void => {
    if (event.target === this.tabs()) {
      this.tab = event.detail.index;
    }
  };

  private header() {
    const Title = headingTag(this.headingLevel, 1);
    const tone = STATUS_VARIANTS.includes(this.statusVariant) ? this.statusVariant : '';
    const statusClasses = { 'cf-status-pill': true, [`cf-status-pill--${tone}`]: Boolean(tone) };
    return (
      <div part="header" class="cf-app-shell__page-header">
        <div part="titles" class="cf-app-shell__titles">
          {this.eyebrow ? (
            <p part="eyebrow" class="cf-eyebrow-label">
              {this.eyebrow}
            </p>
          ) : null}
          <div part="title-row" class="cf-detail-page__title-row">
            <Title part="title" class="cf-page-title">
              {this.heading}
            </Title>
            {this.status ? (
              <span part="status" class={statusClasses}>
                {this.status}
              </span>
            ) : null}
          </div>
        </div>
        {this.slots.has('actions') ? (
          <div part="actions" class="cf-app-shell__actions">
            <slot name="actions"></slot>
          </div>
        ) : null}
      </div>
    );
  }

  render() {
    return (
      <div part="base" class="cf-detail-page">
        {this.slots.has('breadcrumb') ? (
          <div part="breadcrumb">
            <slot name="breadcrumb"></slot>
          </div>
        ) : null}
        {this.header()}
        {this.slots.has('summary') ? (
          <div part="summary">
            <slot name="summary"></slot>
          </div>
        ) : null}
        {this.slots.has('message') ? (
          <div part="message">
            <slot name="message"></slot>
          </div>
        ) : null}
        <div part="content" class="cf-detail-page__sections" onCf-tab-change={this.onTabChange}>
          <slot onSlotchange={this.handleSlotChange}></slot>
        </div>
      </div>
    );
  }
}
