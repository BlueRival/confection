import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './button.tsx';

describe('button', () => {
  it('defines bx-button, which renders with its defaults', async () => {
    const host = await mount<HTMLElement & { variant: string }>('<bx-button>Save</bx-button>');
    expect(host.shadowRoot?.querySelector('button')?.className).toContain('bx-button--primary');
    host.variant = 'tertiary';
    await rendered();
    expect(host.shadowRoot?.querySelector('button')?.className).toContain('bx-button--tertiary');
  });
});
