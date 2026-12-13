// Implements layouts/status-page/spec.md, spec version 0.2.0. Renders the css-elements status page inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { SERVICE_TONE, STAGE_TONE, kindOf, overallOf } from './status-page.helpers';
import type { NoticeSection, OverallStatus, StatusHeadings } from './status-page.types';

interface IndexedNotice {
  readonly item: Element;
  readonly index: number;
}

const pill = (part: string, tone: string, text: string): VNode => (
  <span part={part} class={{ 'bx-status-pill': true, [`bx-status-pill--${tone}`]: tone !== 'neutral' }}>{text}</span>
);

/**
 * A status page is a public page for a service. It shows the overall status, the active incidents, the planned
 * maintenance, the status of each service, and a history of the past 90 days. The overall status is computed from the
 * `bx-status-service` tags: the most severe state of any service wins. The services are `bx-status-service` tags
 * between the tags, and the incidents and the maintenance are `bx-status-notice` tags. The page sorts the notices
 * into the two sections. The title is the `h1` of the page unless `heading-level` says otherwise. The sections are one
 * level below it, and the notices two levels below it. The page does not draw the frame of the portal. Put it in a
 * `bx-app-shell`.
 *
 * @slot - The services, as `bx-status-service` tags, and the notices, as `bx-status-notice` tags.
 * @slot lead - The line under the title: when the status was checked, how often, and the link to subscribe.
 * @slot history - The table of the past 90 days, normally a `bx-table`.
 * @slot history-link - The link to the full history, below the table.
 * @part base - The page.
 * @part heading - The group of the eyebrow, the title, and the lead.
 * @part eyebrow - The line above the title.
 * @part title - The heading element.
 * @part lead - The line under the title.
 * @part overall - The overall status.
 * @part overall-title - The statement of the overall status, a heading.
 * @part overall-text - The line under the statement.
 * @part incidents - The section of the active incidents.
 * @part maintenance - The section of the planned maintenance.
 * @part section-title - The heading of a section.
 * @part none - The sentence that says a section has no entry.
 * @part notices - The list of notices of one section.
 * @part notice - One notice.
 * @part notice-title - The heading of a notice.
 * @part notice-stage - The stage of a notice, a status pill.
 * @part notice-text - The text of a notice.
 * @part notice-meta - The line with the time and the link of a notice.
 * @part services - The section of the services.
 * @part service-list - The list of services.
 * @part service - One service.
 * @part service-name - The name of a service.
 * @part service-description - What a service does for the user.
 * @part service-state - The state of a service, a status pill.
 * @part history - The section of the history.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-status-page',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'status-page.css',
    '../../status/status-pill/status-pill.css', '../../text-styles/eyebrow-label/eyebrow-label.css', '../../text-styles/page-title/page-title.css',
    '../../text-styles/body-text/body-text.css', '../../text-styles/caption-text/caption-text.css',
    '../../text-styles/section-heading/section-heading.css', 'status-page.host.css',
  ],
  shadow: true,
})
export class BxStatusPage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** A line under the overall status. */
  @Prop() summary = '';

  private readonly slots = new SlotWatcher(() => this.host);
  private readonly serviceItems = new ChildItems(() => this.host, 'bx-status-service', 'service');
  private readonly noticeItems = new ChildItems(() => this.host, 'bx-status-notice', 'notice');

  connectedCallback(): void {
    this.slots.connect();
    this.serviceItems.connect();
    this.noticeItems.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.serviceItems.disconnect();
    this.noticeItems.disconnect();
  }

  private renderNotice(item: Element, index: number, NoticeTitle: StatusHeadings['notice']): VNode {
    const heading = itemText(item, 'heading');
    const stage = itemText(item, 'stage');
    const when = itemText(item, 'when');
    const datetime = itemText(item, 'datetime');
    const incident = kindOf(item) === 'incident';
    const time = datetime ? <time dateTime={datetime}>{when}</time> : when;
    return (
      <article part="notice" class="bx-status-page__notice">
        <div class="bx-status-page__notice-head">
          <NoticeTitle part="notice-title" class="bx-status-page__notice-title">{heading}</NoticeTitle>
          {stage ? pill('notice-stage', STAGE_TONE[stage] ?? 'neutral', stage) : null}
        </div>
        <p part="notice-text" class="bx-status-page__notice-text"><slot name={this.noticeItems.slotName(index)}></slot></p>
        <p part="notice-meta" class="bx-caption-text">{incident ? ['Started ', time, '.'] : [time, '.']}{' '}
          <bx-link href={itemText(item, 'href') || '#'}>{incident ? 'Read the incident updates' : 'Read the maintenance notice'}<span class="bx-visually-hidden-text"> for {heading}</span></bx-link></p>
      </article>
    );
  }

  private renderNoticeSection(section: NoticeSection, notices: IndexedNotice[], heads: StatusHeadings): VNode {
    const list = notices.filter(({ item }) => kindOf(item) === section.kind);
    const SectionTitle = heads.section;
    return (
      <section part={section.part} class="bx-status-page__section" aria-labelledby={section.id}>
        <SectionTitle part="section-title" class="bx-section-heading" id={section.id}>{section.title}</SectionTitle>
        {list.length === 0
          ? <p part="none" class="bx-status-page__none">{section.none}</p>
          : <div part="notices" class="bx-status-page__notices">{list.map(({ item, index }) => this.renderNotice(item, index, heads.notice))}</div>}
      </section>
    );
  }

  private renderOverall(overall: OverallStatus, SectionTitle: StatusHeadings['section']): VNode {
    return (
      <section part="overall" class={`bx-status-page__overall bx-status-page__overall--${overall.tone}`} aria-labelledby="overall-title">
        <Icon name={overall.icon} class="bx-status-page__overall-icon" />
        <SectionTitle part="overall-title" class="bx-status-page__overall-title" id="overall-title">{overall.title}</SectionTitle>
        {this.summary ? <p part="overall-text" class="bx-status-page__overall-text">{this.summary}</p> : null}
      </section>
    );
  }

  private renderService(service: Element): VNode {
    const state = itemText(service, 'state') || 'Operational';
    return (
      <li part="service" class="bx-status-page__service">
        <div class="bx-status-page__service-text">
          <p part="service-name" class="bx-status-page__service-name">{itemText(service, 'name')}</p>
          {itemText(service, 'description') ? <p part="service-description" class="bx-status-page__service-description">{itemText(service, 'description')}</p> : null}
        </div>
        {pill('service-state', SERVICE_TONE[state] ?? 'neutral', state)}
      </li>
    );
  }

  private renderServices(services: Element[], SectionTitle: StatusHeadings['section']): VNode | null {
    if (!services.length) return null;
    return (
      <section part="services" class="bx-status-page__section" aria-labelledby="services-title">
        <SectionTitle part="section-title" class="bx-section-heading" id="services-title">Services</SectionTitle>
        <ul part="service-list" class="bx-status-page__services">
          {services.map((service) => this.renderService(service))}
        </ul>
      </section>
    );
  }

  private renderHistory(SectionTitle: StatusHeadings['section']): VNode | null {
    if (!this.slots.has('history')) return null;
    return (
      <section part="history" class="bx-status-page__section" aria-labelledby="history-title">
        <SectionTitle part="section-title" class="bx-section-heading" id="history-title">Past 90 days</SectionTitle>
        <slot name="history"></slot>
        {this.slots.has('history-link') ? <p class="bx-caption-text"><slot name="history-link"></slot></p> : null}
      </section>
    );
  }

  render(): VNode {
    const level = Number(this.headingLevel) || 1;
    const heads: StatusHeadings = { title: headingTag(level, 1), section: headingTag(Math.min(6, level + 1), 2), notice: headingTag(Math.min(6, level + 2), 3) };
    const Title = heads.title;
    const services = this.serviceItems.elements;
    const notices = this.noticeItems.elements.map((item, index) => ({ item, index }));
    const overall = overallOf(services);
    return (
      <div part="base" class="bx-status-page">
        <header part="heading" class="bx-status-page__heading">
          {this.eyebrow ? <p part="eyebrow" class="bx-eyebrow-label">{this.eyebrow}</p> : null}
          <Title part="title" class="bx-page-title">{this.heading}</Title>
          {this.slots.has('lead') ? <p part="lead" class="bx-body-text"><slot name="lead"></slot></p> : null}
        </header>

        {overall ? this.renderOverall(overall, heads.section) : null}

        <div class="bx-status-page__columns">
          {this.renderNoticeSection({ part: 'incidents', id: 'incidents-title', title: 'Active incidents', none: 'No active incidents.', kind: 'incident' }, notices, heads)}
          {this.renderNoticeSection({ part: 'maintenance', id: 'maintenance-title', title: 'Planned maintenance', none: 'No planned maintenance.', kind: 'maintenance' }, notices, heads)}
        </div>

        {this.renderServices(services, heads.section)}
        {this.renderHistory(heads.section)}
      </div>
    );
  }
}
