// Turns the setting "10, 20, 50" into [10, 20, 50]. A list is returned as it is, without the entries that are not above 0.
export const pageSizeList = (value: string | readonly number[] | null | undefined): number[] => {
  if (value === null || value === undefined) {
    return [];
  }
  const numbers = typeof value === 'string' ? value.split(',').map((part) => Number(part.trim())) : [...value];
  return numbers.filter((n) => n > 0);
};

export interface PageNumber {
  readonly type: 'page';
  readonly n: number;
}
export interface PageGap {
  readonly type: 'gap';
  readonly key: string;
}
export type PageEntry = PageNumber | PageGap;

// The page numbers to show: first, last, current, 1 neighbor each side. A gap of exactly 1 page shows that page.
export const pageEntries = (last: number, current: number): PageEntry[] => {
  const wanted = new Set([1, last, current - 1, current, current + 1].filter((n) => n >= 1 && n <= last));
  const numbers = [...wanted].toSorted((a, b) => a - b);
  const entries: PageEntry[] = [];
  numbers.forEach((n, i) => {
    const before = numbers[i - 1];
    if (before !== undefined && n - before === 2) {
      entries.push({ type: 'page', n: before + 1 });
    } else if (before !== undefined && n - before > 2) {
      entries.push({ type: 'gap', key: `gap-${before}` });
    }
    entries.push({ type: 'page', n });
  });
  return entries;
};
