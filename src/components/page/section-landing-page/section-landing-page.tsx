// Implements layouts/section-landing-page/spec.md, spec version 0.2.0. Renders the css-elements section landing page inside its shadow root.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import type { HeadingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import { setsOf } from './section-landing-page.helpers';
import type { LandingCard, LandingGroup } from './section-landing-page.types';
import { mutationObserver } from '../../../shared/observers';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  cards: [] as LandingCard[],
  groups: [] as LandingGroup[],
};

/**
 * A section landing page introduces one section of a service and links to each of its pages from a grid of cards. The
 * eyebrow, the section name, and the intro are attributes. The pages are `cf-section-landing-card` tags between the
 * tags. For a section of 7 to 12 pages, put the cards inside `cf-section-landing-group` tags, one for each set. The
 * cards and the groups can also be set with the `cards` property, `[{ heading, href, meta, description }]`, or the
 * `groups` property, `[{ heading, cards }]`. The breadcrumb and the closing sentence are named slots. The `label`
 * names the list of cards of a flat page for assistive technology. A region with no content is not drawn. The section name is the `h1` of the page, counted from `heading-level`. A group heading is the
 * next level. A card title is the level after the group heading in a grouped page, and the next level after the page
 * heading in a flat page.
 *
 * @slot - The cards, as `cf-section-landing-card` tags, or the groups, as `cf-section-landing-group` tags. The page draws them.
 * @slot breadcrumb - The path to this page, a `cf-breadcrumb`.
 * @slot footer - One sentence that points to help or to a parent section. Put it in a `span`.
 * @part base - The page.
 * @part breadcrumb - The region of the breadcrumb.
 * @part header - The group of the eyebrow, the section name, and the intro.
 * @part eyebrow - The line above the section name.
 * @part title - The section name, the `h1` of the page.
 * @part intro - The sentence about the section.
 * @part group - One set of cards, a section named by its heading.
 * @part group-title - The heading of a group.
 * @part grid - The grid of cards.
 * @part card - One card.
 * @part card-title - The heading of a card. It holds the link and the arrow.
 * @part card-link - The link of a card. It covers the whole card.
 * @part card-count - The line that says how many pages are inside.
 * @part footer - The closing sentence.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-section-landing-page',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'section-landing-page.css',
    '../../cards/card/card.css',
    '../../layout-primitives/grid/grid.css',
    '../../text-styles/body-text/body-text.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    '../../text-styles/lead-paragraph/lead-paragraph.css',
    '../../text-styles/page-title/page-title.css',
    '../../text-styles/section-heading/section-heading.css',
    'section-landing-page.host.css',
  ],
  shadow: true,
})
export class CfSectionLandingPage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The opening sentence under the title. */
  @Prop() lead = '';
  /** The accessible name of the list of cards. Without it, the text `pagesInSection` of the language of the page: "Pages in this section" in English. */
  @Prop() label?: string;
  /** The cards to show, as a list. */
  @Prop({ mutable: true }) cards: LandingCard[] = [];
  /** The sets of cards, each with a heading and its cards. */
  @Prop({ mutable: true }) groups: LandingGroup[] = [];

  private readonly slots = new SlotWatcher(() => this.host);
  // The child tags describe the cards. The page draws again when one is added, removed, or changed.
  private readonly changes = mutationObserver(() => forceUpdate(this.host));

  connectedCallback(): void {
    this.slots.connect();
    this.changes.observe(this.host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['heading', 'href', 'meta', 'description'],
    });
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.changes.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfSectionLandingPage>(this, DEFAULTS);
  }

  private renderCard(Title: HeadingTag, { heading, href, meta, description }: LandingCard): VNode {
    return (
      <article part="card" class="cf-card cf-section-landing-page__card">
        <div class="cf-section-landing-page__card-content">
          <Title part="card-title" class="cf-card__title cf-section-landing-page__card-title">
            <a part="card-link" class="cf-section-landing-page__link" href={href || undefined}>
              {heading}
            </a>
            <Icon name="arrow-right" class="cf-section-landing-page__arrow" />
          </Title>
          {description ? <p class="cf-body-text">{description}</p> : null}
          {meta ? (
            <p part="card-count" class="cf-section-landing-page__meta">
              {meta}
            </p>
          ) : null}
        </div>
      </article>
    );
  }

  private renderGroup(group: LandingGroup, index: number, GroupTitle: HeadingTag, CardTitle: HeadingTag): VNode {
    return (
      <section part="group" class="cf-section-landing-page__group" aria-labelledby={`group-${index}`}>
        <GroupTitle part="group-title" class="cf-section-heading" id={`group-${index}`}>
          {group.heading}
        </GroupTitle>
        <div part="grid" class="cf-grid cf-grid--cols-3">
          {group.cards.map((card) => this.renderCard(CardTitle, card))}
        </div>
      </section>
    );
  }

  private renderBody(): VNode | VNode[] | null {
    const { grouped, list } = setsOf(this.host, this.groups, this.cards);
    const GroupTitle = headingTag(this.headingLevel + 1);
    const CardTitle = headingTag(this.headingLevel + (grouped ? 2 : 1));
    if (grouped) {
      return list.map((group, index) => this.renderGroup(group, index, GroupTitle, CardTitle));
    }
    const cards = list[0]?.cards ?? [];
    if (!cards.length) {
      return null;
    }
    return (
      <section aria-label={this.label ?? textOf(this.host, 'pagesInSection')}>
        <div part="grid" class="cf-grid cf-grid--cols-3">
          {cards.map((card) => this.renderCard(CardTitle, card))}
        </div>
      </section>
    );
  }

  render(): VNode {
    const Title = headingTag(this.headingLevel, 1);
    return (
      <div part="base" class="cf-section-landing-page">
        {this.slots.has('breadcrumb') ? (
          <div part="breadcrumb">
            <slot name="breadcrumb"></slot>
          </div>
        ) : null}
        <header part="header" class="cf-section-landing-page__header">
          {this.eyebrow ? (
            <p part="eyebrow" class="cf-eyebrow-label">
              {this.eyebrow}
            </p>
          ) : null}
          <Title part="title" class="cf-page-title">
            {this.heading}
          </Title>
          {this.lead ? (
            <p part="intro" class="cf-lead-paragraph">
              {this.lead}
            </p>
          ) : null}
        </header>
        {this.renderBody()}
        {this.slots.has('footer') ? (
          <p part="footer" class="cf-section-landing-page__footer cf-body-text">
            <slot name="footer"></slot>
          </p>
        ) : null}
      </div>
    );
  }
}
