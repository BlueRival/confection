import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { allInside, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import './document-canvas.tsx';
import { samples } from './document-canvas.samples.ts';

const BLOCKS = '<p id="a">One</p><p id="b">Two</p><p id="c">Three</p>';
const open = (settings: Record<string, SettingValue> = {}): Promise<HTMLElement> => mountElement('cf-document-canvas', settings, BLOCKS);

// The page of the tests has no layout. This gives the parts of the canvas the sizes that a browser would, with every block 400 pixels tall.
async function laidOut(settings: Record<string, SettingValue> = {}): Promise<{ host: HTMLElement; counts: SettingValue[] }> {
  const styles = { inlineSize: '816px', minBlockSize: '864px', rowGap: '24px', paddingInlineStart: '0px', paddingInlineEnd: '0px' };
  const rules = { breakBefore: 'auto', breakAfter: 'auto', marginBlockStart: '0px', marginBlockEnd: '0px' };
  const box = { x: 0, y: 0, top: 0, left: 0, right: 816, bottom: 400, width: 816, height: 400 };
  vi.spyOn(globalThis, 'getComputedStyle').mockReturnValue(Object.assign(document.createElement('i').style, styles, rules));
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ ...box, toJSON: () => box });
  const host = await open(settings);
  const counts = heard(host, 'cf-pages-change');
  await send(inside(host, 'slot:not([name])'), new Event('slotchange'));
  return { host, counts };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('document-canvas', () => {
  it('is one sheet with all the content where nothing can be measured, as on a server', async () => {
    const host = await open();
    expect(allInside(host, '[part="sheet"]')).toHaveLength(1);
    expect(inside(host, '[part="sheet"]').getAttribute('aria-label')).toBe('Page 1 of 1');
  });

  it('repeats the header and the footer with the page number', async () => {
    const host = await open({ headerStart: 'Report', headerEnd: 'Lines', footerStart: 'Internal' });
    expect(textsOf(host, '[part="header"] p')).toEqual(['Report', 'Lines']);
    expect(textsOf(host, '[part="footer"] p')).toEqual(['Internal', 'Page 1 of 1']);
  });

  it('draws no header without a text for it, and no footer without a text or a number', async () => {
    const host = await open({ hidePageNumbers: true });
    expect(allInside(host, '[part="header"], [part="footer"]')).toHaveLength(0);
  });

  it('has neither on a cover', async () => {
    const host = await open({ cover: true, headerStart: 'Report', footerStart: 'Internal' });
    expect(allInside(host, '[part="header"], [part="footer"]')).toHaveLength(0);
  });

  it('puts each block on its sheet', async () => {
    const { host } = await laidOut({ cover: true, headerStart: 'Report' });
    expect(Array.from(host.children, (block) => block.slot)).toEqual(['sheet-0', 'sheet-0', 'sheet-1']);
    expect(allInside(host, '[part="sheet"]').map((sheet) => sheet.getAttribute('aria-label'))).toEqual(['Page 1 of 2', 'Page 2 of 2']);
    expect(allInside(host, '[part="header"]')).toHaveLength(1);
  });

  it('splits again when the page adds a block, and tells the number of pages', async () => {
    const { host, counts } = await laidOut();
    host.insertAdjacentHTML('beforeend', '<p>Four</p><p>Five</p>');
    await send(inside(host, 'slot:not([name])'), new Event('slotchange'));
    expect(host.lastElementChild?.slot).toBe('sheet-2');
    expect(counts.at(-1)).toEqual({ pages: 3 });
  });

  it('splits again when the page takes a block away', async () => {
    const { host, counts } = await laidOut();
    host.querySelector('#b')?.remove();
    await send(inside(host, 'slot[name="sheet-0"]'), new Event('slotchange'));
    expect(Array.from(host.children, (block) => block.slot)).toEqual(['sheet-0', 'sheet-0']);
    expect(counts.at(-1)).toEqual({ pages: 1 });
  });
});

// These three are measures of the paper in the styles alone. library-tests/document-canvas.test.ts checks them in a browser.
checkContract(import.meta.dirname, samples, {
  settings: ['margins', 'orientation', 'size'],
  // For a canvas that is narrower than its paper, which the same test draws.
  classes: ['cf-document-canvas__frame--smaller'],
});
