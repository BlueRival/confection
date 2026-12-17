import { describe, expect, it } from 'vitest';
import { axisText, longText } from './throughput-chart.helpers.ts';

describe('the label of a week', () => {
  it('is written as a date when it is one, and as it is given when it is not', () => {
    expect(['2026-09-07', '2026-12-31', 'Sprint 4', 7].map((label) => axisText(label, 'en'))).toEqual(['Sep 7', 'Dec 31', 'Sprint 4', '7']);
    expect(['2026-09-07', 'Sprint 4'].map((label) => longText(label, 'en'))).toEqual(['Week of September 7, 2026', 'Sprint 4']);
  });
});
