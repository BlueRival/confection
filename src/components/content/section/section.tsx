// A section numbers itself from its place in the page. The outline (shared/section-outline) reads all the sections and works out the numbers.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { nameSection, outlineAround, outlineChanged, watchOutline } from '../../../shared/section-outline/section-outline';
import type { OutlineEntry, SectionElement } from '../../../shared/section-outline/section-outline';

const DEEPEST_LOOK = 3;

/**
 * A section is a heading with any content below it. Sections lie in sections, and they number themselves over the whole page: 1, 1.1, 1.2, 2. A section that
 * is added, moved or removed changes the numbers of the others, of the links to them (`cf-link` with `section-text`) and of the `cf-table-of-contents`.
 *
 * The heading is a real heading element, one level below the heading of the section around it. A section without an `id` takes one from its heading.
 * Each style of `numbering` counts by itself, so sections with letters after sections with numbers start at A: the appendices of a report.
 *
 * @slot - The content of the section, and the sections in it.
 * @part base - The section.
 * @part heading - The heading, with the number.
 * @part number - The number before the heading.
 * @part content - The content below the heading.
 */
@Component({
  tag: 'cf-section',
  styleUrls: ['../../../shared/shadow-base.css', 'section.css', 'section.host.css'],
  shadow: true,
})
export class CfSection {
  @Element() host!: SectionElement;

  /** The text of the heading. The table of contents and the links to the section show it too. */
  @Prop({ reflect: true }) heading = '';
  /** How the section is numbered. Without it, it has numbers, or nothing when the section around it has no number. */
  @Prop({ reflect: true }) numbering?: 'numbers' | 'letters' | 'roman' | 'none';
  /** The number of this section, for a page that continues another one. The next sections count on from it. */
  @Prop({ reflect: true }) start?: number;
  /** A word before the number, as in "Appendix A". */
  @Prop({ reflect: true }) numberLabel = '';
  /** The level of the heading, from 1 to 6. Without it, it is one below the section around it, and 2 for a section that lies in no other. */
  @Prop({ reflect: true }) headingLevel?: number;
  /** Draws a line below the heading. */
  @Prop({ reflect: true }) ruled = false;

  @State() private entry?: OutlineEntry;
  private unwatch?: () => void;

  @Watch('heading')
  @Watch('numbering')
  @Watch('start')
  @Watch('numberLabel')
  @Watch('headingLevel')
  settingsChanged(): void {
    outlineChanged();
  }

  connectedCallback(): void {
    this.unwatch = watchOutline(this.read);
    outlineChanged();
  }

  componentWillLoad(): void {
    nameSection(this.host);
    this.read();
  }

  disconnectedCallback(): void {
    this.unwatch?.();
    outlineChanged();
  }

  // Draws again only when this section has another number or level.
  private readonly read = (): void => {
    const next = outlineAround(this.host).get(this.host);
    const isSame = next?.label === this.entry?.label && next?.depth === this.entry?.depth && next?.headingLevel === this.entry?.headingLevel;
    if (!isSame) {
      this.entry = next;
    }
  };

  render() {
    const { label = '', depth = 1, headingLevel = 2 } = this.entry ?? {};
    const Heading = headingTag(headingLevel);
    const classes = {
      'cf-section': true,
      'cf-section--depth-2': depth === 2,
      'cf-section--depth-3': depth >= DEEPEST_LOOK,
      'cf-section--ruled': this.ruled,
    };
    return (
      <section part="base" class={classes}>
        <Heading part="heading" class="cf-section__heading">
          {label === '' ? null : (
            <span part="number" class="cf-section__number">
              {`${label} `}
            </span>
          )}
          <span class="cf-section__title">{this.heading}</span>
        </Heading>
        <div part="content" class="cf-section__content">
          <slot></slot>
        </div>
      </section>
    );
  }
}
