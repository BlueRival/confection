import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Tokens } from './echart.types.ts';

// A mock of the browser's 2D drawing context: it keeps a color it can read, ignores one it cannot, and saves and restores its state.
const mockContext = (): Record<string, unknown> => {
  const saved: string[] = [];
  let fill = '#000000';
  return {
    font: '',
    get fillStyle(): string {
      return fill;
    },
    set fillStyle(value: string) {
      if (/^#[0-9a-f]{6}$/i.test(value)) {
        fill = value.toLowerCase();
      }
    },
    save: (): void => {
      saved.push(fill);
    },
    restore: (): void => {
      fill = saved.pop() ?? fill;
    },
    measureText(text: string): { width: number } {
      return { width: text.length * (this.font === '600 12px Serif' ? 7 : 1) };
    },
  };
};

// The helpers make their drawing context when they load, so the page is mocked before each import.
const helpersOnPage = async (): Promise<typeof import('./echart.helpers.ts')> => {
  vi.resetModules();
  vi.stubGlobal('document', { createElement: () => ({ getContext: () => mockContext() }) });
  return import('./echart.helpers.ts');
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('the echart helpers on a page', () => {
  it('turns a color the browser reads into its own form, and one it cannot read into black, even after another color', async () => {
    const { normalize } = await helpersOnPage();
    expect([normalize('#AABBCC'), normalize('not a color'), normalize('#112233'), normalize('nope')]).toEqual([
      '#aabbcc',
      '#000000',
      '#112233',
      '#000000',
    ]);
  });

  it('measures a legend text in the legend type of the theme', async () => {
    const { legendTextWidth } = await helpersOnPage();
    expect(legendTextWidth('Spend', { weightMd: 600, sizeSm: 12, family: 'Serif' } as Tokens)).toBe(35);
  });
});
