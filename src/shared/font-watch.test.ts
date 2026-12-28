import { afterEach, describe, expect, it, vi } from 'vitest';
import { watchFonts } from './font-watch.ts';

const settled = (): Promise<void> => new Promise((done) => setTimeout(done));

/** A mock of the fonts of a page. */
function mockFonts(status: 'loading' | 'loaded'): EventTarget {
  const fonts = Object.assign(new EventTarget(), { status, ready: Promise.resolve() });
  vi.stubGlobal('document', { fonts });
  return fonts;
}

afterEach(() => vi.unstubAllGlobals());

describe('watchFonts', () => {
  it('runs when fonts have come, also in a browser that says only that they start to load', async () => {
    const fonts = mockFonts('loaded');
    const run = vi.fn<() => void>();
    watchFonts(run);
    await settled();
    expect(run).not.toHaveBeenCalled();
    fonts.dispatchEvent(new Event('loadingdone'));
    expect(run).toHaveBeenCalledTimes(1);
    fonts.dispatchEvent(new Event('loading'));
    await settled();
    expect(run).toHaveBeenCalledTimes(2);
  });

  it('runs for fonts that load already', async () => {
    mockFonts('loading');
    const run = vi.fn<() => void>();
    watchFonts(run);
    await settled();
    expect(run).toHaveBeenCalledTimes(1);
  });

  it('does not run after its end', async () => {
    const fonts = mockFonts('loading');
    const run = vi.fn<() => void>();
    watchFonts(run)();
    fonts.dispatchEvent(new Event('loadingdone'));
    await settled();
    expect(run).not.toHaveBeenCalled();
  });

  it('does nothing where the page knows nothing of its fonts', () => {
    vi.stubGlobal('document', {});
    expect(() => watchFonts(() => undefined)()).not.toThrow();
  });
});
