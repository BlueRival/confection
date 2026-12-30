import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './progress-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './progress-bar.samples.ts';

describe('progress-bar', () => {
  it('renders cf-progress-bar with its defaults', async () => {
    const host = await mount('<cf-progress-bar></cf-progress-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('is a progress bar for a task, with a mark for a task that failed', async () => {
    const host = await mount('<cf-progress-bar label="Upload" value="40" variant="error"></cf-progress-bar>');
    expect(host.shadowRoot?.querySelector('[part="track"]')?.getAttribute('role')).toBe('progressbar');
    expect(host.shadowRoot?.querySelector('[part="value-text"] [part="icon"]')).not.toBeNull();
  });

  it('with measure, is a meter of a limit: no mark of a task, and the figures in words are its value text', async () => {
    const host = await mount('<cf-progress-bar measure label="Storage" value="84" value-text="84 GB of 100 GB" variant="error"></cf-progress-bar>');
    const track = host.shadowRoot?.querySelector('[part="track"]');
    expect(track?.getAttribute('role')).toBe('meter');
    expect(track?.getAttribute('aria-valuetext')).toBe('84 GB of 100 GB');
    expect(host.shadowRoot?.querySelector('[part="value-text"] [part="icon"]')).toBeNull();
  });

  it('names the state in a line under the bar, and takes the warning look', async () => {
    const host = await mount('<cf-progress-bar measure label="Budget" value="84" variant="warning" status="Close to the limit"></cf-progress-bar>');
    expect(host.shadowRoot?.querySelector('[part="status"]')?.textContent).toBe('Close to the limit');
    expect(host.shadowRoot?.querySelector('[part="container"]')?.classList.contains('cf-progress-bar--warning')).toBe(true);
    const bare = await mount('<cf-progress-bar label="Budget" value="84"></cf-progress-bar>');
    expect(bare.shadowRoot?.querySelector('[part="status"]')).toBeNull();
  });
});

checkContract(import.meta.dirname, samples);
