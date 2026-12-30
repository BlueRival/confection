import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const layer = ([name, holds, owner]: readonly [string, string, string]): string =>
  `<cf-card variant="subtle"><div class="cf-grid cf-grid--cols-3"><strong>${name}</strong><span>${holds}</span><span class="cf-caption-text">${owner}</span></div></cf-card>`;
const LAYERS = [
  ['Business unit workloads', 'Applications and data', 'Business unit or vendor'],
  ['Business unit bootstrap', 'Project, service account and sign-on mapping', 'Platform team'],
  ['Shared networking', 'VPN to on-premises and shared network hub', 'Platform team'],
  ['Organization policy', 'Folders and security rules', 'Platform team'],
  ['Cloud provider', 'Data centers, hardware and managed services', 'Provider'],
] as const;

export const example: Example = {
  title: 'Layer stack slide',
  group: 'Slides',
  description:
    'The layers of a system from the top down, with what each holds and who owns it. It is a `slide-frame` with a tight `stack` of subtle `card`s, and each card is a `grid` of three columns: the name, what the layer holds, and its owner. The top layer is the one closest to the reader of the slide.',
  samples: [
    {
      name: 'Five layers with their owners',
      html: slide({
        id: 'layers-five',
        title: '5 layers separate business unit work from platform controls',
        page: 13,
        body: `<div class="cf-stack cf-stack--tight">
  ${LAYERS.map(layer).join('\n  ')}
</div>`,
      }),
    },
    {
      name: 'Three layers',
      html: slide({
        id: 'layers-three',
        title: 'Business units own only the top layer',
        page: 14,
        body: `<div class="cf-stack cf-stack--tight">
  ${LAYERS.slice(0, 3).map(layer).join('\n  ')}
</div>`,
      }),
    },
  ],
};
