// Implements layouts/home-page/spec.md, spec version 0.2.0. Renders the css-elements home page inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { values } from '../../../generated/values';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import { marked } from '../../../shared/text-kinds';
import type { HomeNewsItem, HomeTask } from './home-page.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { tasks: [] as HomeTask[], news: [] as HomeNewsItem[] };

/**
 * A home page is the front door of a service: it names the service, offers the main task, and links to the tasks, the
 * news, and the help that people come for. The eyebrow, the service name, and the lead are attributes. The content
 * between the tags is the main task: a `bx-button` and an optional `bx-link`. The alerts, the service status, the
 * figures, and the help are named slots. The tasks and the news are array properties. A region with no content is not
 * drawn. The service name is the `h1` of the page, the sections are `h2`, and the tasks and the news are `h3`, counted
 * from `heading-level`.
 *
 * `tasks` is `[{ heading, text, href, icon }]`, and each is one card that is one link. `news` is
 * `[{ heading, text, date, href }]`.
 *
 * @slot - The main task: a `bx-button`, and a `bx-link` for the second way in. They sit in the hero.
 * @slot alerts - Up to 2 `bx-alert-banner` tags above the hero.
 * @slot hero-aside - The status of the service beside the heading of the status panel, normally a status pill.
 * @slot figures - The figures of the status panel, as `bx-stat-block` tags. Each is a list item.
 * @slot help - The help: the contact facts, the actions, and a note. The page draws the panel around them.
 * @part base - The page.
 * @part alerts - The region of the alerts.
 * @part hero - The hero section.
 * @part band - The brand band along the top edge of the hero.
 * @part hero-text - The group of the eyebrow, the heading, the lead, and the main task.
 * @part eyebrow - The line above the heading that names the owner of the service.
 * @part hero-title - The heading, the `h1` of the page.
 * @part hero-lead - The sentence about the service.
 * @part main-task - The region of the main task.
 * @part status - The status panel beside the hero text.
 * @part status-title - The heading of the status panel.
 * @part figures - The list of figures.
 * @part status-link - The link under the figures.
 * @part top-tasks - The section of the task cards.
 * @part top-tasks-title - The heading of the tasks.
 * @part task - One task card.
 * @part task-link - The link of a task. It covers the card.
 * @part updates - The section of the updates.
 * @part updates-title - The heading of the updates.
 * @part updates-link - The link to all updates.
 * @part update - One update.
 * @part help - The section of the help.
 * @part help-title - The heading of the help.
 * @part help-panel - The panel that holds the help.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-home-page',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'home-page.css',
    '../../brand-identity/brand-band/brand-band.css', '../../cards/card/card.css',
    '../../layout-primitives/cluster/cluster.css', '../../layout-primitives/grid/grid.css', '../../content/heading/heading.css',
    '../../text-styles/body-text/body-text.css', '../../text-styles/caption-text/caption-text.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css', '../../text-styles/section-heading/section-heading.css', 'home-page.host.css',
  ],
  shadow: true,
})
export class BxHomePage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The opening sentence under the title. */
  @Prop() lead = '';
  /** The heading of the side section. */
  @Prop() asideHeading = '';
  /** The text of the link of the side section. Without it no link is shown. */
  @Prop() asideLinkLabel = '';
  /** The address of the link of the side section. */
  @Prop() asideLinkHref = '#';
  /** The heading above the top tasks. */
  @Prop() tasksHeading = 'What do you want to do?';
  /** The tasks to show, as a list. */
  @Prop({ mutable: true }) tasks: HomeTask[] = [];
  /** The heading above the news. */
  @Prop() newsHeading = 'Updates';
  /** The text of the link to all news. */
  @Prop() newsLinkLabel = 'All updates';
  /** The address of the link to all news. */
  @Prop() newsLinkHref = '#all-news';
  /** The news items, each with a date, an address, a heading, and a text. An empty list shows no section. */
  @Prop({ mutable: true }) news: HomeNewsItem[] = [];
  /** The heading of the help section. */
  @Prop() helpHeading = 'Get help';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<BxHomePage>(this, DEFAULTS);
  }

  // A figure between the tags is a list item for assistive technology.
  private readonly markFigures = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    slot.assignedElements().forEach((el) => { if (!el.hasAttribute('role')) el.setAttribute('role', 'listitem'); });
  };

  private renderAside(): VNode {
    const Section = headingTag(this.headingLevel + 1);
    return (
      <aside part="status" class="bx-home-page__hero-aside" aria-labelledby={this.asideHeading ? 'home-status' : undefined}>
        <div class="bx-cluster bx-cluster--between">
          {this.asideHeading ? <Section part="status-title" class="bx-card__title" id="home-status">{this.asideHeading}</Section> : null}
          <slot name="hero-aside"></slot>
        </div>
        {this.slots.has('figures') ? <div part="figures" class="bx-home-page__figures" role="list"><slot name="figures" onSlotchange={this.markFigures}></slot></div> : null}
        {this.asideLinkLabel ? <a part="status-link" href={this.asideLinkHref}>{this.asideLinkLabel}</a> : null}
      </aside>
    );
  }

  private renderTasks(): VNode {
    const Section = headingTag(this.headingLevel + 1);
    const Task = headingTag(this.headingLevel + 2);
    return (
      <section part="top-tasks" class="bx-home-page__section" aria-labelledby="home-tasks">
        <Section part="top-tasks-title" class="bx-section-heading" id="home-tasks">{this.tasksHeading}</Section>
        <div class="bx-grid bx-grid--cols-3">
          {this.tasks.map((task) => (
            <article part="task" class="bx-card bx-home-page__task"><div class="bx-home-page__task-content">
              <span class="bx-home-page__task-art" aria-hidden="true"><Icon name={task.icon} class="bx-home-page__task-icon" /></span>
              <Task class="bx-card__title"><a part="task-link" class="bx-home-page__task-link" href={task.href}>{task.heading}</a></Task>
              <p class="bx-body-text">{task.text}</p>
            </div></article>
          ))}
        </div>
      </section>
    );
  }

  private renderNews(): VNode {
    const Section = headingTag(this.headingLevel + 1);
    const Item = headingTag(this.headingLevel + 2);
    return (
      <section part="updates" class="bx-home-page__section" aria-labelledby="home-news">
        <div class="bx-home-page__section-header">
          <Section part="updates-title" class="bx-section-heading" id="home-news">{this.newsHeading}</Section>
          {this.newsLinkLabel ? <a part="updates-link" href={this.newsLinkHref}>{this.newsLinkLabel}</a> : null}
        </div>
        <ul class="bx-home-page__news" role="list">
          {this.news.map((item) => (
            <li part="update" class="bx-home-page__news-item">
              {item.date ? <p class="bx-caption-text"><time>{item.date}</time></p> : null}
              <Item class="bx-home-page__news-title"><a href={item.href}>{marked(item.heading)}</a></Item>
              {item.text ? <p class="bx-body-text">{marked(item.text)}</p> : null}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  private renderHelp(): VNode {
    const Section = headingTag(this.headingLevel + 1);
    return (
      <section part="help" class="bx-home-page__section" aria-labelledby="home-help">
        <Section part="help-title" class="bx-section-heading" id="home-help">{this.helpHeading}</Section>
        <div part="help-panel" class="bx-card bx-card--subtle"><div class="bx-card__content bx-home-page__help"><slot name="help"></slot></div></div>
      </section>
    );
  }

  private renderHero(hasAside: boolean): VNode {
    const Title = headingTag(this.headingLevel, 1);
    return (
      <section part="hero" class="bx-home-page__hero" aria-labelledby="home-title">
        {values.band.count > 0 ? <div part="band" class="bx-brand-band bx-brand-band--thick" aria-hidden="true"></div> : null}
        <div class={hasAside ? 'bx-home-page__hero-body' : 'bx-home-page__hero-body bx-home-page__hero-body--solo'}>
          <div part="hero-text" class="bx-home-page__hero-text">
            {this.eyebrow ? <p part="eyebrow" class="bx-eyebrow-label">{this.eyebrow}</p> : null}
            <Title part="hero-title" class="bx-heading bx-heading--display-md" id="home-title">{this.heading}</Title>
            {this.lead ? <p part="hero-lead" class="bx-home-page__lead">{this.lead}</p> : null}
            {this.slots.has() ? <div part="main-task" class="bx-home-page__hero-actions"><slot></slot></div> : null}
          </div>
          {hasAside ? this.renderAside() : null}
        </div>
      </section>
    );
  }

  render() {
    const hasAside = Boolean(this.asideHeading) || this.slots.has('hero-aside') || this.slots.has('figures');
    const hasNews = this.news.length > 0;
    const hasHelp = this.slots.has('help');
    return (
      <div part="base" class="bx-home-page">
        {this.slots.has('alerts') ? <div part="alerts" class="bx-home-page__alerts"><slot name="alerts"></slot></div> : null}
        {this.renderHero(hasAside)}
        {this.tasks.length ? this.renderTasks() : null}
        {hasNews || hasHelp ? (
          <div class="bx-home-page__split">
            {hasNews ? this.renderNews() : null}
            {hasHelp ? this.renderHelp() : null}
          </div>
        ) : null}
      </div>
    );
  }
}
