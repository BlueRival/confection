import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'With duration and transcript',
    tag: 'cf-video-embed',
    settings: {
      heading: 'How to request a project',
      description: 'A walkthrough of the request form, the review steps, and what to expect in the first week.',
      duration: '4:12',
      transcript: 'Read the transcript of How to request a project',
      transcriptHref: '#transcript',
    },
    html: '',
  },
  {
    name: 'Without duration, 4 by 3',
    tag: 'cf-video-embed',
    settings: {
      ratio: '4x3',
      heading: 'Set up billing alerts',
      description: 'Shown to new project owners. Updated October 2026.',
      transcript: 'Read the transcript of Set up billing alerts',
      transcriptHref: '#billing-transcript',
    },
    html: '',
  },
  {
    name: 'Section heading level 2',
    tag: 'cf-video-embed',
    settings: {
      heading: 'Read your monthly cost report',
      description: 'How to find the cost report and read each line of it.',
      duration: '5:18',
      headingLevel: 2,
      transcript: 'Read the transcript of Read your monthly cost report',
      transcriptHref: '#cost-transcript',
    },
    html: '',
  },
];
