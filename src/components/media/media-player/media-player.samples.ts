import type { Sample } from '../../../../spec-support/sample.ts';
import { melody } from '../../../shared/sample-melody.ts';
import * as drawings from '../../../shared/sample-pictures.ts';

const [C, D, E, G, A] = [262, 294, 330, 392, 440];
const captions = (lines: readonly string[]): string =>
  `data:text/vtt,${encodeURIComponent(`WEBVTT\n\n${lines.map((line, i) => `00:0${i * 2}.000 --> 00:0${i * 2 + 2}.000\n${line}`).join('\n\n')}`)}`;

export const samples: readonly Sample[] = [
  {
    name: 'A video with all controls',
    tag: 'cf-media-player',
    settings: {
      heading: 'The north ridge',
      headingLevel: 2,
      description: 'A flight along the ridge in early May, with the sounds of the valley.',
      src: melody([C, E, G, E, C, E, G, A, G, E, D, C]),
      poster: drawings.PEAKS,
      duration: '0:06',
      controls: 'full',
      transcript: 'Read the transcript of The north ridge',
      transcriptHref: '#transcript',
      chapters: [
        { start: 0, label: 'The valley' },
        { start: 2, label: 'The forest' },
        { start: 4, label: 'The top' },
      ],
      tracks: [
        { src: captions(['Birds in the valley', 'Wind in the trees', 'It is quiet at the top']), language: 'en', label: 'English', default: true },
        { src: captions(['Pájaros en el valle', 'Viento en los árboles', 'Hay silencio en la cima']), language: 'es', label: 'Español' },
      ],
    },
    html: '',
  },
  {
    name: 'A sound with a playlist and a transcript',
    tag: 'cf-media-player',
    settings: {
      kind: 'audio',
      controls: 'full',
      withoutControls: 'speed',
      playlist: [
        { src: melody([G, E, C, D, E, C]), heading: 'Episode 1: How a season starts', duration: '0:03' },
        { src: melody([C, D, E, G, A, G]), heading: 'Episode 2: Seeds and soil', duration: '0:03' },
        { src: melody([A, G, E, D, C, C]), heading: 'Episode 3: The first harvest', duration: '0:03' },
      ],
    },
    html: '<div slot="transcript"><p>Every season starts with a plan. We talk about what to plant first, and why the soil decides more than the calendar.</p></div>',
  },
  {
    name: 'A tour that opens in a lightbox',
    tag: 'cf-media-player',
    settings: {
      kind: 'tour',
      place: 'lightbox',
      ratio: '21x9',
      heading: 'Walk through the lighthouse',
      description: 'Look around on every floor. The tour works with a mouse, a finger, and the arrow keys.',
      src: `data:text/html,${encodeURIComponent('<body style="margin:0;display:grid;place-items:center;height:100vh;font:20px sans-serif;background:#cfe3ea;color:#1a1d21">The first floor of the lighthouse</body>')}`,
      poster: drawings.LAKE,
    },
    html: '',
  },
];
