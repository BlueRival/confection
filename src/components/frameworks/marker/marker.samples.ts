import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Discs for four participants",
    html: "<div class=\"cf-grid cf-grid--cols-2\"><cf-cell-grid rows=\"1\" columns=\"4\"><cf-cell-grid-cell column=\"1\"><span class=\"cf-marker cf-marker--participant-1\" role=\"img\" aria-label=\"Participant 1\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"2\"><span class=\"cf-marker cf-marker--participant-2\" role=\"img\" aria-label=\"Participant 2\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"3\"><span class=\"cf-marker cf-marker--participant-3\" role=\"img\" aria-label=\"Participant 3\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"4\"><span class=\"cf-marker cf-marker--participant-4\" role=\"img\" aria-label=\"Participant 4\"></span></cf-cell-grid-cell></cf-cell-grid></div>",
  },
  {
    name: "Squares and letters",
    html: "<div class=\"cf-grid cf-grid--cols-2\"><cf-cell-grid rows=\"1\" columns=\"4\"><cf-cell-grid-cell column=\"1\"><span class=\"cf-marker cf-marker--square cf-marker--participant-1\" role=\"img\" aria-label=\"Participant 1\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"2\"><span class=\"cf-marker cf-marker--square cf-marker--participant-2\" role=\"img\" aria-label=\"Participant 2\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"3\"><span class=\"cf-marker cf-marker--glyph cf-marker--participant-3\" role=\"img\" aria-label=\"Participant 3\">A</span></cf-cell-grid-cell><cf-cell-grid-cell column=\"4\"><span class=\"cf-marker cf-marker--glyph cf-marker--participant-4\" role=\"img\" aria-label=\"Participant 4\">B</span></cf-cell-grid-cell></cf-cell-grid></div>",
  },
  {
    name: "Outlined, ring, dashed, and preview",
    html: "<div class=\"cf-grid cf-grid--cols-2\"><cf-cell-grid rows=\"1\" columns=\"4\"><cf-cell-grid-cell column=\"1\"><span class=\"cf-marker cf-marker--outlined cf-marker--participant-1\" role=\"img\" aria-label=\"Participant 1\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"2\"><span class=\"cf-marker cf-marker--ring cf-marker--participant-2\" role=\"img\" aria-label=\"Participant 2\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"3\"><span class=\"cf-marker cf-marker--ring cf-marker--dashed cf-marker--participant-3\" role=\"img\" aria-label=\"Participant 3\"></span></cf-cell-grid-cell><cf-cell-grid-cell column=\"4\"><span class=\"cf-marker cf-marker--preview cf-marker--participant-4\" role=\"img\" aria-label=\"Participant 4\"></span></cf-cell-grid-cell></cf-cell-grid></div>",
  },
];
