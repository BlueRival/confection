// Runs in the page: one step with the modal windows of the samples. Playwright sends the function into the page alone, so it uses nothing but the
// page and its argument; the types it names are only types.
import type { SampleSettings, SettingValues } from './samples.ts';

/** One step with the modal windows of the samples: which components have one, by place, and which of them is to show it. */
export interface ModalStep {
  /** The settings of every sample, given only for the first answer, which searches the page. */
  readonly samples: readonly SampleSettings[];
  readonly hosts: readonly number[];
  readonly shown: number | null;
  /** The settings that open the window of the component at the place `shown`. */
  readonly opens: SettingValues;
  /**
   * What the step does: `open` gives the component at the place `shown` the settings that open its window, `opened` tells whether that window is
   * there, `close` closes every other window, and `read` tells whether the page is in the state asked for.
   */
  readonly act: 'open' | 'opened' | 'close' | 'read';
}
export interface ModalState {
  readonly places: number[];
  /** For each place, the settings that open its window. */
  readonly opens: SettingValues[];
  /** The name of the sample of each place. */
  readonly titles: string[];
  readonly shown: boolean;
}

// Runs in the page. The components of the samples at the places `hosts` each show a modal window, which a component inside them may draw. The one
// at the place `shown` is to show its window and every other is to have none. To close a window it is cancelled, the way the Escape key does; to
// open one, its component gets the settings of its sample again. The answer is null until the page is in the state that the step asks for. With
// no `hosts` nothing changes, and the answer tells which places show a modal window.
export function modalStep(to: ModalStep): ModalState | null {
  const modalIn = (host: HTMLElement | undefined): HTMLDialogElement | null => {
    const left: (ShadowRoot | null)[] = [host?.shadowRoot ?? null];
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      const modal = at?.querySelector<HTMLDialogElement>('dialog:modal') ?? null;
      if (modal !== null) {
        return modal;
      }
      left.push(...[...(at?.querySelectorAll('*') ?? [])].flatMap((one) => (one.shadowRoot === null ? [] : [one.shadowRoot])));
    }
    return null;
  };
  // The whole page is searched once, for the first answer, which marks each component that shows a modal window. Later steps read the marks.
  const MARK = 'data-sheet-modal';
  if (to.hosts.length === 0) {
    const open = [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"] *')].filter(
      (one) => one.shadowRoot !== null && modalIn(one) !== null,
    );
    open.forEach((one) => one.setAttribute(MARK, ''));
  }
  const holders = [...document.querySelectorAll<HTMLElement>(`[${MARK}]`)];
  const sectionOf = (holder: HTMLElement | undefined): HTMLElement | null => holder?.closest<HTMLElement>('[data-sheet="sample"]') ?? null;
  // The settings a component has in its sample. One that the HTML of the sample opens by an attribute is opened by its setting `open`.
  const settingsOf = (holder: HTMLElement): SettingValues => {
    const section = sectionOf(holder);
    const sample = to.samples[[...document.querySelectorAll('[data-sheet="sample"]')].indexOf(Object(section))];
    if (section?.firstElementChild === holder && Object.keys(sample?.settings ?? {}).length > 0) {
      return sample?.settings ?? {};
    }
    return sample?.inner[holder.dataset['inner'] ?? ''] ?? { open: true };
  };
  const cancel = (modal: HTMLDialogElement | null): void => {
    if (modal?.dispatchEvent(new Event('cancel', { cancelable: true })) === true) {
      modal.close();
    }
  };
  const others = to.hosts.filter((place) => place !== to.shown);
  if (to.act === 'open' && to.shown !== null) {
    Object.assign(holders[to.shown] ?? {}, to.opens);
  }
  if (to.act === 'close') {
    others.forEach((place) => cancel(modalIn(holders[place])));
  }
  if (to.shown !== null && modalIn(holders[to.shown]) === null) {
    return null;
  }
  if (to.act !== 'opened' && others.some((place) => modalIn(holders[place]) !== null)) {
    return null;
  }
  const box = to.shown === null ? null : (modalIn(holders[to.shown])?.getBoundingClientRect() ?? null);
  return {
    places: holders.map((_holder, place) => place),
    opens: to.hosts.length === 0 ? holders.map(settingsOf) : [],
    titles: holders.map((holder) => sectionOf(holder)?.title ?? ''),
    shown: box !== null && box.width > 0 && box.height > 0 && box.top >= 0 && box.left >= 0 && box.bottom <= innerHeight && box.right <= innerWidth,
  };
}
