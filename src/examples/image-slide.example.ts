import type { Example } from '../../spec-support/sample.ts';
import { footer, slide } from './slide.ts';

const PICTURE = `<svg viewBox="0 0 960 300" role="img" aria-label="Home page of the storefront portal with a banner and 3 task cards." style="inline-size: 100%; block-size: auto; display: block">
  <rect width="960" height="300" style="fill: var(--cf-color-background-surface-subtle)"></rect>
  <rect width="960" height="90" style="fill: var(--cf-color-background-brand)"></rect>
  <rect x="60" y="28" width="360" height="16" rx="4" style="fill: var(--cf-color-text-on-brand)"></rect>
  <rect x="60" y="56" width="240" height="10" rx="4" style="fill: var(--cf-color-text-on-brand); opacity: 0.6"></rect>
  <rect x="60" y="130" width="250" height="130" rx="8" style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"></rect>
  <rect x="355" y="130" width="250" height="130" rx="8" style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"></rect>
  <rect x="650" y="130" width="250" height="130" rx="8" style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"></rect>
</svg>`;
const CAPTION = 'Layout of the storefront portal home page in October 2026: a banner and 3 task cards. Source: records team.';

export const example: Example = {
  title: 'Image slide',
  group: 'Slides',
  description:
    'One picture that proves the title, with a caption that says what it shows and where it comes from. It is a `slide-frame` with a `figure-and-caption` in its body. For a picture beside the text, the body is a `grid` of two columns with the caption in the first and the picture in the second. The picture has a text for people who cannot see it.',
  samples: [
    {
      name: 'A picture with its caption',
      html: slide({
        id: 'image-portal',
        title: 'The records team storefront portal runs in the landing zone',
        page: 12,
        body: `<cf-figure-and-caption>${PICTURE}<span slot="caption">${CAPTION}</span></cf-figure-and-caption>`,
      }),
    },
    {
      name: 'The picture beside the text',
      html: `<section class="cf-slide-frame" aria-labelledby="image-split">
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--cols-2">
      <div class="cf-stack">
        <h2 class="cf-slide-frame__title" id="image-split">The portal served 3.1 million filers in October</h2>
        <p class="cf-body-text">${CAPTION}</p>
      </div>
      ${PICTURE}
    </div>
  </div>
  ${footer(16)}
</section>`,
    },
  ],
};
