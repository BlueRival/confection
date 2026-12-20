import { textAround } from '../../../shared/language/language';
// Implements layouts/access-explainer-page/spec.md, spec version 0.2.0. Renders the css-elements access explainer page inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { isoDate, slug } from './access-explainer-page.helpers';

interface Section {
  readonly heading: string;
  readonly id: string;
}

/**
 * An access explainer page tells a reader who can use a system, what each level allows, and how to ask for access. The
 * eyebrow, the title, the summary, and the date the rules were last reviewed are attributes. The sections are
 * `cf-access-explainer-section` tags between the tags: the page draws each one with its heading, and builds the "On this
 * page" list from their headings when `show-contents` is set. The breadcrumb and the Request access button have their
 * own slots. The title is the `h1` of the page unless `heading-level` says otherwise, and the section headings are one
 * level below it. The page does not draw the frame of the portal. Put it in a `cf-app-shell`.
 *
 * @slot - The sections, as `cf-access-explainer-section` tags.
 * @slot breadcrumb - The trail to the page, a `cf-breadcrumb`.
 * @slot actions - The Request access button.
 * @part base - The page. It is a container, so its columns follow the width of the main region.
 * @part breadcrumb - The region of the breadcrumb.
 * @part header - The region of the eyebrow, the title, the summary, and the actions.
 * @part eyebrow - The line above the title.
 * @part title - The heading element of the page.
 * @part summary - The summary of who can get access.
 * @part actions - The row of the button and the review date.
 * @part reviewed - The line that gives the date the rules were last reviewed.
 * @part body - The area that holds the contents list and the sections.
 * @part contents - The column of the "On this page" list.
 * @part sections - The column of the sections.
 * @part section - One section.
 * @part section-title - The heading of a section.
 */
@Component({
  tag: 'cf-access-explainer-page',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    '../../text-styles/page-title/page-title.css',
    '../../text-styles/caption-text/caption-text.css',
    '../../text-styles/section-heading/section-heading.css',
    'access-explainer-page.css',
    'access-explainer-page.host.css',
  ],
  shadow: true,
})
export class CfAccessExplainerPage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** One or two sentences under the title that say who can get access. */
  @Prop() summary = '';
  /** The date the rules were last reviewed, as the text to show. */
  @Prop() reviewed = '';
  /** Shows the list of links to the sections of the page. */
  @Prop({ reflect: true }) showContents = false;

  private readonly slots = new SlotWatcher(() => this.host);
  private readonly sectionItems = new ChildItems(() => this.host, 'cf-access-explainer-section', 'section');

  connectedCallback(): void {
    this.slots.connect();
    this.sectionItems.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.sectionItems.disconnect();
  }

  private renderHeader(): VNode {
    const Title = headingTag(Number(this.headingLevel) || 1, 1);
    const date = isoDate(this.reviewed);
    return (
      <header part="header" class="cf-access-explainer-page__header">
        {this.eyebrow ? (
          <p part="eyebrow" class="cf-eyebrow-label">
            {this.eyebrow}
          </p>
        ) : null}
        <Title part="title" class="cf-page-title">
          {this.heading}
        </Title>
        {this.summary ? (
          <p part="summary" class="cf-access-explainer-page__summary">
            {this.summary}
          </p>
        ) : null}
        {this.slots.has('actions') || this.reviewed ? (
          <div part="actions" class="cf-access-explainer-page__actions">
            <slot name="actions"></slot>
            {this.reviewed ? (
              <p part="reviewed" class="cf-caption-text">
                {textAround(this.host, 'rulesLastReviewed', { time: <time dateTime={date || undefined}>{this.reviewed}</time> })}
              </p>
            ) : null}
          </div>
        ) : null}
      </header>
    );
  }

  private renderSections(sections: Section[]): VNode {
    const level = Number(this.headingLevel) || 1;
    const SectionTitle = headingTag(Math.min(6, level + 1), 2);
    return (
      <div part="sections" class="cf-access-explainer-page__sections">
        {sections.map(({ id, heading }, i) => (
          <section part="section" class="cf-access-explainer-page__section" id={id} aria-labelledby={`${id}-title`}>
            <SectionTitle part="section-title" class="cf-section-heading" id={`${id}-title`}>
              {heading}
            </SectionTitle>
            <slot name={this.sectionItems.slotName(i)}></slot>
          </section>
        ))}
      </div>
    );
  }

  render(): VNode {
    const sections = this.sectionItems.elements.map((section, i) => {
      const heading = itemText(section, 'heading');
      return { heading, id: slug(heading) || `section-${i + 1}` };
    });
    const hasContents = this.showContents && sections.length > 0;
    return (
      <div part="base" class="cf-access-explainer-page">
        {this.slots.has('breadcrumb') ? (
          <div part="breadcrumb">
            <slot name="breadcrumb"></slot>
          </div>
        ) : null}
        {this.renderHeader()}
        <div part="body" class={{ 'cf-access-explainer-page__body': true, 'cf-access-explainer-page__body--single': !hasContents }}>
          {hasContents ? (
            <div part="contents" class="cf-access-explainer-page__contents">
              <cf-in-page-navigation items={sections.map(({ id, heading }) => ({ id, label: heading }))}></cf-in-page-navigation>
            </div>
          ) : null}
          {this.renderSections(sections)}
        </div>
      </div>
    );
  }
}
