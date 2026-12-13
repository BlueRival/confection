import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './avatar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './avatar.samples.ts';

describe('avatar', () => {
  it('renders cf-avatar with its defaults', async () => {
    const host = await mount('<cf-avatar></cf-avatar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('shows the initials when the photo does not load, and tries again with a new address', async () => {
    const host = await mount('<cf-avatar name="Maria Santos" src="gone.jpg"></cf-avatar>');
    const image = () => host.shadowRoot?.querySelector('img');
    expect(host.shadowRoot?.querySelector('[part="base"]')?.getAttribute('aria-label')).toBe('Maria Santos');
    image()?.dispatchEvent(new Event('error'));
    await rendered();
    expect(image()).toBeNull();
    expect(host.shadowRoot?.textContent).toBe('MS');
    host.setAttribute('src', 'new.jpg');
    await rendered();
    expect(image()?.getAttribute('src')).toBe('new.jpg');
  });
});

checkContract(import.meta.dirname, samples);
