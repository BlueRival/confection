import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Five rows by six columns",
    tag: "bx-cell-grid",
    settings: {"rows": 5, "columns": 6, "cellName": "Assign slot"},
    html: "<bx-cell-grid-cell row=\"2\" column=\"2\" emphasis></bx-cell-grid-cell><bx-cell-grid-cell row=\"2\" column=\"3\" emphasis></bx-cell-grid-cell><bx-cell-grid-cell row=\"3\" column=\"3\" current></bx-cell-grid-cell>",
  },
  {
    name: "Round brand cells by column, with labels",
    tag: "bx-cell-grid",
    settings: {"rows": 6, "columns": 7, "byColumn": true, "round": true, "brand": true, "available": "columns", "labels": true, "cellName": "Assign slot"},
    html: "",
  },
  {
    name: "Spaced, locked, with a notice over it",
    tag: "bx-cell-grid",
    settings: {"rows": 3, "columns": 3, "spaced": true, "locked": true, "available": "cells", "scrim": "Paused for maintenance until 6:00 p.m. UTC"},
    html: "",
  },
];
