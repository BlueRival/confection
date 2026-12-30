// The frame of a slide, made of general parts, for the examples of slides: a section in the shape of a slide, with a header, a body and a footer.
interface Frame {
  /** The attribute that names the slide for a screen reader. */
  readonly name: string;
  readonly brand?: boolean;
}
interface Slide {
  readonly id: string;
  readonly title: string;
  readonly page: number;
  readonly body: string;
  readonly eyebrow?: string;
  readonly lead?: string;
  readonly source?: string;
}

const indent = (html: string): string => html.trim().replaceAll('\n', '\n    ');

// 16:9, and taller when the content needs it. The text of a list, a table or a card is larger than on a page, so that it reads from the back of a room.
const SHAPE = 'aspect-ratio: 16 / 9; padding: 4% 5%; break-after: page';
const TEXT = [
  '--cf-type-body-md-font-size: var(--cf-type-title-md-font-size)',
  '--cf-type-body-md-line-height: var(--cf-type-title-md-line-height)',
  '--cf-type-body-sm-font-size: var(--cf-type-body-lg-font-size)',
  '--cf-type-body-sm-line-height: var(--cf-type-body-lg-line-height)',
].join('; ');
const LINE = 'border: var(--cf-border-width-thin) solid var(--cf-color-border-subtle)';

export const frame = ({ name, brand = false }: Frame, ...parts: readonly string[]): string =>
  `<section class="cf-band${brand ? ' cf-band--brand' : ''} cf-stack" ${name}
  style="${SHAPE}${brand ? '' : `; ${LINE}`};
    ${TEXT}">
  ${parts.join('\n  ')}
</section>`;

/** The line under the title. */
export const leadLine = (text: string): string =>
  `<p class="cf-lead-paragraph" style="font-size: var(--cf-type-title-lg-font-size); line-height: var(--cf-type-title-lg-line-height)">${text}</p>`;

/** A header in the middle of the slide, for a slide with little more than a title. */
export const middle = (html: string): string => `<header class="cf-stack" style="flex: 1; justify-content: center">
    ${indent(html)}
  </header>`;

/** The line at the bottom with the name of the talk and the number of the slide. */
export const footer = (page: number): string => `<footer class="cf-cluster cf-cluster--between">
    <span class="cf-caption-text">Cloud platform briefing, October 2026</span>
    <span class="cf-caption-text">${page}</span>
  </footer>`;

export function slide({ id, title, page, body, eyebrow, lead, source }: Slide): string {
  const header = [
    eyebrow ? `<p class="cf-eyebrow-label">${eyebrow}</p>` : '',
    `<h2 class="cf-heading cf-heading--display-sm" id="${id}">${title}</h2>`,
    lead ? leadLine(lead) : '',
  ].filter((line) => line !== '');
  return frame(
    { name: `aria-labelledby="${id}"` },
    `<header class="cf-stack cf-stack--tight">
    ${header.join('\n    ')}
  </header>`,
    `<div class="cf-stack" style="flex: 1">
    ${indent(body)}
  </div>`,
    ...(source ? [`<p class="cf-caption-text"><strong>Source:</strong> ${source}</p>`] : []),
    footer(page),
  );
}
