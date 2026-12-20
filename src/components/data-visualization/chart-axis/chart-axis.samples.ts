import type { Sample } from '../../../../spec-support/sample.ts';

const axis = (ticks: string[], cats: string[], summary: string): string => {
  const rows = ticks.map((t, i) => {
    const y = 130 - i * (110 / (ticks.length - 1));
    return `<line class="${i === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}" x1="50" x2="380" y1="${y}" y2="${y}"></line><text class="cf-chart-axis__tick" x="44" y="${y + 4}" text-anchor="end">${t}</text>`;
  });
  const step = 330 / cats.length;
  const labels = cats.map(
    (c, i) =>
      `<text class="cf-chart-axis__category${i === 1 ? ' cf-chart-axis__category--active' : ''}" x="${50 + step * i + step / 2}" y="150" text-anchor="middle">${c}</text>`,
  );
  return `<figure class="cf-chart-axis"><div class="cf-chart-axis__plot" style="--chart-axis-plot-block-size: 160px"><svg class="cf-chart-axis__svg" viewBox="0 0 400 160" width="400" height="160" role="img" aria-label="Axis">${rows.join('')}${labels.join('')}</svg></div><figcaption class="cf-chart-axis__summary">${summary}</figcaption></figure>`;
};

export const samples: readonly Sample[] = [
  {
    name: 'Money ticks',
    html: axis(
      ['$0', '$20K', '$40K', '$60K', '$80K'],
      ['Records', 'Billing', 'Support', 'Platform'],
      'The value axis runs from $0 to $80K in steps of $20K. Billing is the active category.',
    ),
  },
  {
    name: 'Count ticks',
    html: axis(
      ['0', '20', '40', '60', '80'],
      ['Critical', 'High', 'Medium', 'Low'],
      'The value axis runs from 0 to 80 in steps of 20. High is the active category.',
    ),
  },
  {
    name: 'Percent ticks',
    html: axis(
      ['90%', '92.5%', '95%', '97.5%', '100%'],
      ['Records', 'Billing', 'Support', 'Platform'],
      'The value axis starts at 90%, not at 0, and runs to 100% in steps of 2.5%. Billing is the active category.',
    ),
  },
];
