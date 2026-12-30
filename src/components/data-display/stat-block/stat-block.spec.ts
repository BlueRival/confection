import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './stat-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stat-block.samples.ts';

describe('stat-block', () => {
  it('renders cf-stat-block with its defaults', async () => {
    const host = await mount('<cf-stat-block></cf-stat-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('draws the chart region only when a chart is given', async () => {
    const bare = await mount('<cf-stat-block label="Spend" value="1"></cf-stat-block>');
    expect(bare.shadowRoot?.querySelector('[part="chart"]')).toBeNull();
    const host = await mount('<cf-stat-block label="Spend" value="1"><svg slot="chart"></svg></cf-stat-block>');
    expect(host.shadowRoot?.querySelector('[part="chart"] slot[name="chart"]')).not.toBeNull();
  });

  it('with link text, draws the link under the figure and leaves the label as text', async () => {
    const host = await mount('<cf-stat-block label="Spend" value="1" href="#report" link-text="View the report"></cf-stat-block>');
    const link = host.shadowRoot?.querySelector('[part="link"]');
    expect(link?.textContent).toContain('View the report');
    expect(link?.getAttribute('href')).toBe('#report');
    expect(host.shadowRoot?.querySelector('[part="label"] a')).toBeNull();
    expect(host.shadowRoot?.querySelector('.cf-drill-down__item')).toBeNull();
  });

  it('without link text, the label is the link and covers the block', async () => {
    const host = await mount('<cf-stat-block label="Spend" value="1" href="#report"></cf-stat-block>');
    expect(host.shadowRoot?.querySelector('[part="label"] a[part="link"]')?.textContent).toBe('Spend');
    expect(host.shadowRoot?.querySelector('.cf-drill-down__item')).not.toBeNull();
  });

  it('takes the display size for the one figure of a slide, and the colors for the brand color', async () => {
    const host = await mount('<cf-stat-block label="Days" value="12" size="display" variant="on-brand"></cf-stat-block>');
    const base = host.shadowRoot?.querySelector('[part="base"]');
    expect(base?.classList.contains('cf-stat-block--display')).toBe(true);
    expect(base?.classList.contains('cf-stat-block--on-brand')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {});
