import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './pagination.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './pagination.samples.ts';

interface PageHost extends HTMLElement {
  page: number;
  pageSize: number;
  current: number;
  pages: number;
}

// The pagination of 236 items in pages of 20, with the page set.
const pager = (settings: Record<string, SettingValue> = {}): Promise<PageHost> =>
  mountElement<PageHost>('cf-pagination', { totalItems: 236, pageSize: 20, page: 3, ...settings });
const shown = (host: HTMLElement): string[] => textsOf(host, '.cf-pagination__item--page, .cf-pagination__item--ellipsis');
const control = (host: HTMLElement, name: string): HTMLElement => inside(host, `[aria-label="${name}"]`);

describe('pagination', () => {
  it('renders cf-pagination with its defaults', async () => {
    const host = await mount('<cf-pagination></cf-pagination>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('moves with the page buttons, tells the page once for each move, and does nothing at the ends or on the current page', async () => {
    const host = await pager({ page: 1 });
    const changes = heard(host, 'cf-change');
    await click(control(host, 'Previous page'));
    await click(control(host, 'Page 1, current page'));
    expect([changes.length, control(host, 'Previous page').getAttribute('aria-disabled')]).toEqual([0, 'true']);
    await click(control(host, 'Next page'));
    await click(control(host, 'Page 12'));
    expect([host.page, changes, control(host, 'Next page').getAttribute('aria-disabled')]).toEqual([
      12,
      [expect.objectContaining({ page: 2 }), expect.objectContaining({ page: 12 })],
      'true',
    ]);
    await click(control(host, 'Next page'));
    expect(changes).toHaveLength(2);
  });

  it('keeps the focus on the control that was used after the numbers change', async () => {
    const host = await pager({ page: 1 });
    const next = control(host, 'Next page');
    next.focus();
    await click(next);
    expect(host.shadowRoot?.activeElement).toBe(control(host, 'Next page'));
    await click(control(host, 'Page 3'));
    expect(host.shadowRoot?.activeElement).toBe(control(host, 'Page 3, current page'));
  });

  it('shows the first, last, current, and neighbor pages with a gap where pages are left out, and a lone page in place of a gap', async () => {
    const host = await pager({ page: 6 });
    expect(shown(host)).toEqual(['1', '...', '5', '6', '7', '...', '12']);
    expect(control(host, 'Page 6, current page').getAttribute('aria-current')).toBe('page');
    host.page = 4;
    await send(host, new Event('x'));
    expect(shown(host)).toEqual(['1', '2', '3', '4', '5', '...', '12']);
    expect(textsOf(host, '[part="status"]')).toEqual(['Page 4 of 12']);
  });

  it('says which items show, and says there are none when the list is empty', async () => {
    const host = await pager({ page: 12 });
    expect(textsOf(host, '[part="summary"]')).toEqual(['Showing 221 to 236 of 236 results']);
    Reflect.set(host, 'noun', 'files');
    Reflect.set(host, 'totalItems', 0);
    await send(host, new Event('x'));
    expect(textsOf(host, '[part="summary"]')).toEqual(['No files']);
    expect([host.pages, host.current]).toEqual([1, 1]);
  });

  it('keeps the page inside the pages that exist, and counts pages from the page count when there is no item count', async () => {
    const host = await mountElement<PageHost>('cf-pagination', { totalPages: 4, page: 9 });
    expect([host.current, host.pages, host.page]).toEqual([4, 4, 9]);
    expect(textsOf(host, '[part="status"]')).toEqual(['Page 4 of 4']);
    expect(host.shadowRoot?.querySelector('[part="summary"]')).toBeNull();
    expect(host.shadowRoot?.querySelector('select')).toBeNull();
  });

  it('keeps the first item in view when the page size changes, and tells the page the size and the page once', async () => {
    const host = await pager({ pageSizeOptions: '10, 20, 50' });
    const sizes = heard(host, 'cf-change');
    const select = inside<HTMLSelectElement>(host, 'select');
    expect(allInside(select, 'option').map((one) => one.textContent)).toEqual(['10', '20', '50']);
    select.value = '10';
    await send(select, new Event('change', { bubbles: true }));
    expect([host.page, host.pageSize, sizes]).toEqual([5, 10, [{ pageSize: 10, page: 5 }]]);
    select.value = '50';
    await send(select, new Event('change', { bubbles: true }));
    expect([host.page, textsOf(host, '[part="summary"]')]).toEqual([1, ['Showing 1 to 50 of 236 results']]);
  });

  it('offers a page size that is not in the list, and no field for sizes when none are set', async () => {
    const host = await pager({ pageSize: 25, pageSizeOptions: [10, 50, 0] });
    expect(allInside(host, 'select option').map((one) => one.textContent)).toEqual(['10', '25', '50']);
    const bare = await pager();
    expect(bare.shadowRoot?.querySelector('select')).toBeNull();
  });

  it('is made of links with the address of each page, and tells the page nothing, when it has an address template', async () => {
    const host = await pager({ hrefTemplate: '/list?p={page}', page: 1 });
    const changes = heard(host, 'cf-change');
    expect(control(host, 'Page 2').getAttribute('href')).toBe('/list?p=2');
    expect(control(host, 'Next page').getAttribute('href')).toBe('/list?p=2');
    expect(control(host, 'Previous page').hasAttribute('href')).toBe(false);
    expect(control(host, 'Previous page').getAttribute('aria-disabled')).toBe('true');
    expect(host.shadowRoot?.querySelector('[part="summary"]')?.hasAttribute('aria-live')).toBe(false);
    await click(control(host, 'Page 2'));
    expect(changes).toHaveLength(0);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['current', 'noun', 'pageSize', 'pageSizeOptions', 'pages', 'totalItems'],
});
