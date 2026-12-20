// Runs in the page: what the sheet came to once the page is drawn. Playwright sends the function into the page alone, so it uses nothing but the
// page and its argument; the types it names are only types. load-page.ts parses what it returns.
import type { SampleSettings } from './samples.ts';

/** What the sheet of a page came to. Each list names the things that failed, so an empty list is a pass. */
export interface PageRead {
  readonly counts: { readonly token: number; readonly component: number; readonly class: number; readonly sample: number };
  readonly tokensWithNoValue: string[];
  readonly componentsNotDefined: string[];
  readonly componentsNotRendered: string[];
  readonly classesWithNoBox: string[];
  readonly settingsNotSet: string[];
  readonly samplesThatDrawNothing: string[];
}

export function readPage(samples: readonly SampleSettings[]): PageRead {
  const all = (kind: string): HTMLElement[] => [...document.querySelectorAll<HTMLElement>(`[data-sheet="${kind}"]`)];
  const defined = (one: HTMLElement): boolean => customElements.get(one.localName) !== undefined;
  // Every component on the page: the ones of the sheet, and the ones in the samples, which may be inside one another.
  const components = (): HTMLElement[] =>
    [...document.querySelectorAll<HTMLElement>('[data-sheet="component"], [data-sheet="sample"] *')].filter((one) => one.localName.includes('-'));
  // An element that takes room, wherever it is: one that is kept off the page until it has the focus still counts.
  const hasSize = (one: Element): boolean => one.getBoundingClientRect().width > 0 && one.getBoundingClientRect().height > 0;
  // Every element inside one, with what each component draws inside itself.
  const within = (top: Element): Element[] => {
    const found: Element[] = [];
    const left: (Element | ShadowRoot)[] = [top];
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      const below = [...at.querySelectorAll('*')];
      found.push(...below);
      left.push(...below.flatMap((one) => (one.shadowRoot === null ? [] : [one.shadowRoot])));
    }
    return found;
  };
  const hasBox = (one: HTMLElement): boolean =>
    one.getClientRects().length > 0 || getComputedStyle(one).display === 'none' || getComputedStyle(one).display === 'contents';
  return {
    counts: { token: all('token').length, component: all('component').length, class: all('class').length, sample: all('sample').length },
    tokensWithNoValue: all('token')
      .filter((one) => getComputedStyle(one).getPropertyValue('--applied').trim() === '')
      .map((one) => one.textContent ?? ''),
    componentsNotDefined: components()
      .filter((one) => !defined(one))
      .map((one) => one.localName),
    componentsNotRendered: components()
      .filter((one) => defined(one) && !one.classList.contains('hydrated'))
      .map((one) => one.localName),
    classesWithNoBox: all('class')
      .filter((one) => !hasBox(one))
      .map((one) => one.className),
    // The settings of each sample that its component does not hold: the section of a sample holds its component first, and a component inside is
    // found by its attribute data-inner.
    settingsNotSet: all('sample').flatMap((section, index) =>
      [['', samples[index]?.settings ?? {}] as const, ...Object.entries(samples[index]?.inner ?? {})].flatMap(([inner, settings]) => {
        const component = inner === '' ? section.firstElementChild : section.querySelector(`[data-inner="${inner}"]`);
        return Object.entries(settings)
          .filter(([name, value]) => JSON.stringify(Object(component)[name]) !== JSON.stringify(value))
          .map(([name]) => `${section.title}: ${inner === '' ? '' : `${inner}: `}${name}`);
      }),
    ),
    samplesThatDrawNothing: all('sample')
      .filter((one) => !within(one).some(hasSize))
      .map((one) => one.title),
  };
}
