import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './tree-view.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, heardToggles, inside, press } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './tree-view.samples.ts';

const TREE = [
  {
    id: 'a',
    label: 'Alpha',
    children: [
      { id: 'a1', label: 'Apple' },
      { id: 'a2', label: 'Avocado' },
    ],
  },
  { id: 'b', label: 'Beta' },
  { id: 'c', label: 'Gamma', children: [{ id: 'c1', label: 'Grape' }] },
];

interface TreeHost extends HTMLElement {
  expanded: string[];
  selected: string;
}

// The tree of three top nodes, its rows by node id, and the id of the row that has the focus.
async function tree(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: TreeHost; row: (id: string) => HTMLElement; focused: () => string | undefined }> {
  const host = await mountElement<TreeHost>('cf-tree-view', { nodes: TREE, ...settings });
  return {
    host,
    row: (id) => inside(host, `[data-id="${id}"]`),
    focused: () => (host.shadowRoot?.activeElement as HTMLElement | null)?.dataset.id,
  };
}

describe('tree-view', () => {
  it('renders cf-tree-view with its defaults', async () => {
    const host = await mount('<cf-tree-view></cf-tree-view>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('moves the focus with the arrow keys, Home and End over the rows that show, and stops at the ends', async () => {
    const { host, row, focused } = await tree({ expanded: ['a'] });
    const steps: Array<string | undefined> = [];
    await press(row('a'), 'ArrowUp');
    steps.push(focused());
    for (const key of ['ArrowDown', 'ArrowDown', 'End', 'ArrowDown', 'ArrowUp', 'Home']) {
      await press(inside(host, '[tabindex="0"]'), key);
      steps.push(focused());
    }
    expect(steps).toEqual([undefined, 'a1', 'a2', 'c', 'c', 'b', 'a']);
  });

  it('opens a branch with ArrowRight, goes into it, and closes it or goes to the parent with ArrowLeft, and tells the page once', async () => {
    const { host, row, focused } = await tree();
    const toggles = heardToggles(host);
    await press(row('a'), 'ArrowRight');
    expect([host.expanded, row('a').getAttribute('aria-expanded'), toggles]).toEqual([['a'], 'true', [{ id: 'a', open: true }]]);
    await press(row('a'), 'ArrowRight');
    expect(focused()).toBe('a1');
    await press(row('a1'), 'ArrowLeft');
    expect(focused()).toBe('a');
    await press(row('a'), 'ArrowLeft');
    expect([host.expanded, toggles]).toEqual([
      [],
      [
        { id: 'a', open: true },
        { id: 'a', open: false },
      ],
    ]);
    await press(row('b'), ['ArrowRight', 'ArrowLeft']);
    expect(toggles).toHaveLength(2);
  });

  it('selects with Enter and Space and a click, and tells the page each time with the node', async () => {
    const { host, row } = await tree({ expanded: ['a'] });
    const selects = heard(host, 'cf-select');
    await press(row('b'), 'Enter');
    expect([host.selected, row('b').getAttribute('aria-selected'), row('a').getAttribute('aria-selected')]).toEqual(['b', 'true', 'false']);
    await press(row('a1'), ' ');
    await click(row('c'));
    expect(host.selected).toBe('c');
    expect(selects).toEqual([
      { id: 'b', node: TREE[1] },
      { id: 'a1', node: TREE[0]?.children?.[0] },
      { id: 'c', node: TREE[2] },
    ]);
  });

  it('opens every branch of the level with the star key, and only the ones that are closed', async () => {
    const { host, row } = await tree({ expanded: ['c'] });
    const toggles = heardToggles(host);
    await press(row('b'), '*');
    expect(host.expanded).toEqual(['c', 'a']);
    expect(toggles).toEqual([{ id: 'a', open: true }]);
  });

  it('goes to the next row that starts with the typed letters, around the end, and forgets them after a pause', async () => {
    const { host, row, focused } = await tree();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    try {
      await press(row('a'), 'g');
      expect(focused()).toBe('c');
      await press(inside(host, '[tabindex="0"]'), 'a');
      expect(focused()).toBe('c');
      await vi.advanceTimersByTimeAsync(600);
      await press(inside(host, '[tabindex="0"]'), 'b');
      expect(focused()).toBe('b');
      await press(row('b'), 'x');
      expect(focused()).toBe('b');
    } finally {
      vi.useRealTimers();
    }
  });

  it('opens and closes a branch with its toggle without selecting it', async () => {
    const { host, row } = await tree();
    const selects = heard(host, 'cf-select');
    const toggle = (): HTMLElement => inside(row('a'), '[part="toggle"]');
    await click(toggle());
    expect(allInside(host, '[role="group"]')).toHaveLength(1);
    await click(toggle());
    expect([host.expanded, allInside(host, '[role="group"]').length, selects.length]).toEqual([[], 0, 0]);
  });

  it('tells a screen reader the level, size, position, and open state of each row', async () => {
    const { row } = await tree({ expanded: ['a'], label: 'Fruit' });
    const state = (id: string): Array<string | null> =>
      ['aria-level', 'aria-setsize', 'aria-posinset', 'aria-expanded'].map((name) => row(id).getAttribute(name));
    expect(state('a2')).toEqual(['2', '2', '2', null]);
    expect(state('c')).toEqual(['1', '3', '3', 'false']);
    expect(state('a')).toEqual(['1', '3', '1', 'true']);
    expect(row('a').getAttribute('aria-owns')).toBe(inside(present(row('a').parentElement), '[role="group"]').id);
  });

  it('goes to any depth, with one more step of space for each level', async () => {
    const ids = Array.from({ length: 12 }, (_, level) => `level-${level}`);
    const nodes = ids.reduceRight<SettingValue[]>((children, id) => [{ id, label: id, children }], []);
    const { row } = await tree({ nodes, expanded: ids });
    expect(['level-0', 'level-11'].map((id) => row(id).style.getPropertyValue('--_indent'))).toEqual(['0', '11']);
  });

  it('shows a list of details as columns, as many as the row with the most of them', async () => {
    const nodes = [
      { id: 'a', label: 'A', detail: ['1 KB', 'May 2'] },
      { id: 'b', label: 'B', detail: '3 files' },
    ];
    const { host, row } = await tree({ nodes });
    expect(inside(host, '[part="tree"]').style.getPropertyValue('--_columns')).toBe('2');
    expect(allInside(row('a'), '.cf-tree-view__columns > *').map((one) => one.textContent)).toEqual(['1 KB', 'May 2']);
    expect(allInside(row('b'), '.cf-tree-view__columns')).toEqual([]);
  });

  it('shows what the page gives for a row in place of its label, or at its end', async () => {
    const host = await mountElement('cf-tree-view', { nodes: TREE }, '<b slot="b">Our own text</b><button slot="c-end">Share</button>');
    const parts = (id: string): number[] =>
      ['[part="label"]', `slot[name="${id}"]`, `slot[name="${id}-end"]`].map((what) => allInside(host, `[data-id="${id}"] ${what}`).length);
    expect([parts('a'), parts('b'), parts('c')]).toEqual([
      [1, 0, 0],
      [0, 1, 0],
      [1, 0, 1],
    ]);
  });

  it('shows no rows for no nodes, and keeps a single tab stop that follows the selected node', async () => {
    const empty = await tree({ nodes: [] });
    expect(allInside(empty.host, '[role="treeitem"]')).toHaveLength(0);
    const { host } = await tree({ selected: 'b' });
    expect(allInside(host, '[tabindex="0"]').map((one) => one.dataset.id)).toEqual(['b']);
  });

  it('leaves a key that does nothing there alone: the page keeps the key, and the tree does not change', async () => {
    const { host, row, focused } = await tree({ expanded: ['a'] });
    const selects = heard(host, 'cf-select');
    const toggles = heardToggles(host);
    const plain = await press(row('a'), 'Escape');
    const shortcut = await press(row('a'), 'a', { ctrlKey: true });
    expect([plain.defaultPrevented, shortcut.defaultPrevented]).toEqual([false, false]);
    expect([focused(), host.expanded, host.selected, selects.length, toggles.length]).toEqual([undefined, ['a'], '', 0, 0]);
  });
});

checkContract(import.meta.dirname, samples, { slots: ['<id>', '<id>-end'] });
