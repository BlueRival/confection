import { describe, expect, it } from 'vitest';
import './button.tsx';

describe('bx-button', () => {
  it('probe', async () => {
    document.body.innerHTML = '<bx-button variant="secondary">Save</bx-button>';
    const host = document.querySelector('bx-button') as HTMLElement & { componentOnReady?: () => Promise<unknown> };
    console.log('onReady', typeof host.componentOnReady, 'sync', host.shadowRoot?.innerHTML.length);
    await host.componentOnReady?.();
    console.log('after', host.shadowRoot?.querySelector('button')?.className, host.className);
    (host as unknown as { variant: string }).variant = 'tertiary';
    await Promise.resolve();
    console.log('microtask', host.shadowRoot?.querySelector('button')?.className);
    await new Promise((r) => requestAnimationFrame(r));
    console.log('frame', host.shadowRoot?.querySelector('button')?.className);
    expect(1).toBe(1);
  });
});
