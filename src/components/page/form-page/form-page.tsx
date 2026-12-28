// Implements layouts/form-page/spec.md, spec version 0.2.0. Renders the css-elements form page inside its shadow root.
import { Component, Element, Method, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { isSlot, SlotWatcher } from '../../../shared/slots';
import { resizeObserver } from '../../../shared/observers';
import { textOf } from '../../../shared/language/language';

// The width of the page, in CSS pixels, below which the action buttons fill the width of the column.
const NARROW = 480;

/**
 * A form page is the layout of a page that holds one form or one step of a form: a navigation line, a message,
 * the heading group (eyebrow, progress, heading, and lead), the fields, the actions, and an optional aside. The eyebrow,
 * heading, and lead are attributes. The fields are the content between the tags. The `form` element is the page's own:
 * put the tag inside `<form novalidate>`, and the fields and the submit button between the tags join that form, so the
 * browser submits it and the page validates on its `submit` event. Put the form in the main region of the page, for
 * example inside a `cf-app-shell`.
 *
 * @slot - The fields: `cf-text-input`, `cf-select`, `cf-radio-group`, and the like.
 * @slot nav - The line above the page: a `cf-breadcrumb`, or a Back button on a step of a longer form.
 * @slot errors - A message above the heading, such as a `cf-alert-banner` about a form that could not be saved.
 * @slot progress - A `cf-progress-bar` between the eyebrow and the heading, for a step of a longer form.
 * @slot status - A message about the last submit, such as a `cf-callout` that says the form was saved.
 * @slot actions - The buttons of the form. The first is the submit button, with `type="submit"`.
 * @slot aside - Help beside the form from the wide range, and under it below that: links and contact details.
 * @part base - The page.
 * @part body - The area that holds the navigation, the column, and the aside.
 * @part nav - The region of the navigation line.
 * @part column - The form column.
 * @part heading-group - The group of the eyebrow, the progress bar, the heading, and the lead.
 * @part eyebrow - The line above the heading.
 * @part title - The heading.
 * @part lead - The sentence that says why the questions are asked.
 * @part form - The region that holds the fields and the actions.
 * @part fields - The region of the fields.
 * @part actions - The region of the buttons.
 * @part aside - The help region, a complementary landmark.
 * @part aside-title - The heading of the aside.
 */
@Component({
  tag: 'cf-form-page',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'form-page.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    '../../text-styles/page-title/page-title.css',
    'form-page.host.css',
  ],
  shadow: true,
})
export class CfFormPage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The opening sentence under the title. */
  @Prop() lead = '';
  /** The heading of the side section. Without it, the text `getHelp` of the language of the page: "Get help" in English. */
  @Prop() asideHeading?: string;

  // Help text may hold no link, so the help region takes the focus while it scrolls, and the keyboard can scroll it.
  @State() asideScrolls = false;

  private readonly slots = new SlotWatcher(() => this.host);
  // The action buttons that this page made full width, so it can take the attribute off again.
  private readonly widened = new WeakSet<Element>();
  private readonly resize = resizeObserver(() => this.fitActions());
  private aside?: HTMLElement;
  private readonly asideResize = resizeObserver(() => {
    this.asideScrolls = this.aside !== undefined && this.aside.scrollHeight > this.aside.clientHeight;
  });
  private readonly takeAside = (aside?: HTMLElement): void => {
    if (aside !== this.aside) {
      this.asideResize.disconnect();
      this.aside = aside;
      if (aside) {
        this.asideResize.observe(aside);
      }
    }
  };
  private readonly onActionsChange = (): void => this.fitActions();

  connectedCallback(): void {
    this.slots.connect();
    this.resize.observe(this.host);
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.resize.disconnect();
    this.asideResize.disconnect();
  }

  componentDidRender(): void {
    this.fitActions();
  }

  // Below the default range each action button fills the width of the column. A button can only be made wide from
  // outside its own shadow root through its `full-width` attribute.
  private fitActions(): void {
    const slot = this.host.shadowRoot?.querySelector('slot[name="actions"]');
    if (!isSlot(slot)) {
      return;
    }
    const narrow = this.host.getBoundingClientRect().width < NARROW;
    for (const button of slot.assignedElements({ flatten: true })) {
      if (button.localName !== 'cf-button') {
        continue;
      }
      if (narrow && !button.hasAttribute('full-width')) {
        button.setAttribute('full-width', '');
        this.widened.add(button);
      } else if (!narrow && this.widened.has(button)) {
        button.removeAttribute('full-width');
        this.widened.delete(button);
      }
    }
  }

  /** Moves focus to the heading. A page that shows a new step calls this, so a screen reader starts at the new heading. */
  @Method()
  async focusHeading(): Promise<void> {
    const title = this.host.shadowRoot?.querySelector('[part="title"]');
    if (title instanceof HTMLElement) {
      title.focus();
    }
  }

  private renderHeadingGroup(): VNode {
    const Title = headingTag(this.headingLevel, 1);
    return (
      <div part="heading-group" class="cf-form-page__heading-group">
        {this.eyebrow ? (
          <p part="eyebrow" class="cf-eyebrow-label">
            {this.eyebrow}
          </p>
        ) : null}
        <slot name="progress"></slot>
        <Title part="title" class="cf-page-title" tabindex="-1">
          {this.heading}
        </Title>
        {this.lead ? (
          <p part="lead" class="cf-form-page__lead">
            {this.lead}
          </p>
        ) : null}
      </div>
    );
  }

  private renderAside(): VNode {
    return (
      <aside
        part="aside"
        class="cf-form-page__aside"
        ref={this.takeAside}
        tabindex={this.asideScrolls ? '0' : undefined}
        aria-labelledby={(this.asideHeading ?? textOf(this.host, 'getHelp')) ? 'aside-title' : undefined}
        aria-label={(this.asideHeading ?? textOf(this.host, 'getHelp')) ? undefined : textOf(this.host, 'help')}
      >
        {(this.asideHeading ?? textOf(this.host, 'getHelp')) ? (
          <h2 part="aside-title" class="cf-form-page__aside-title" id="aside-title">
            {this.asideHeading ?? textOf(this.host, 'getHelp')}
          </h2>
        ) : null}
        <slot name="aside"></slot>
      </aside>
    );
  }

  render(): VNode {
    const hasAside = this.slots.has('aside');
    return (
      <div part="base" class={hasAside ? 'cf-form-page cf-form-page--with-aside' : 'cf-form-page'}>
        <div part="body" class="cf-form-page__body">
          {this.slots.has('nav') ? (
            <div part="nav" class="cf-form-page__nav">
              <slot name="nav"></slot>
            </div>
          ) : null}
          <div part="column" class="cf-form-page__column">
            <slot name="errors"></slot>
            {this.renderHeadingGroup()}
            <slot name="status"></slot>
            <div part="form" class="cf-form-page__form">
              <div part="fields" class="cf-form-page__fields">
                <slot></slot>
              </div>
              {this.slots.has('actions') ? (
                <div part="actions" class="cf-form-page__actions">
                  <slot name="actions" onSlotchange={this.onActionsChange}></slot>
                </div>
              ) : null}
            </div>
          </div>
          {hasAside ? this.renderAside() : null}
        </div>
      </div>
    );
  }
}
