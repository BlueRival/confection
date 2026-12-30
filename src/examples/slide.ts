// The frame of a slide with its title, its body and its footer, for the examples of slides.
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

/** The line at the bottom with the name of the talk and the number of the slide. */
export const footer = (page: number): string => `<footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">${page}</p>
  </footer>`;

export function slide({ id, title, page, body, eyebrow, lead, source }: Slide): string {
  const header = [
    eyebrow ? `<p class="cf-eyebrow-label">${eyebrow}</p>` : '',
    `<h2 class="cf-slide-frame__title" id="${id}">${title}</h2>`,
    lead ? `<p class="cf-slide-frame__lead">${lead}</p>` : '',
  ].filter((line) => line !== '');
  const sourceLine = source
    ? `
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text"><strong>Source:</strong> ${source}</p>
  </div>`
    : '';
  return `<section class="cf-slide-frame" aria-labelledby="${id}">
  <header class="cf-slide-frame__header">
    ${header.join('\n    ')}
  </header>
  <div class="cf-slide-frame__body">
    ${indent(body)}
  </div>${sourceLine}
  ${footer(page)}
</section>`;
}
