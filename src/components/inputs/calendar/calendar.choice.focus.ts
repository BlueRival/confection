// Moves the focus in the choice of a month and a year.
import { placeAfter } from './calendar.choice';

/** Focuses the month or the year on view, with that year in the middle of its list, or the title of a month after its choice has closed. */
export function focusChoice(root: ShadowRoot, wanted: 'month' | 'year' | 'title', title: number): void {
  if (wanted === 'title') {
    root.querySelector<HTMLElement>(`[data-title="${title}"]`)?.focus();
    return;
  }
  const [years, year] = [
    root.querySelector<HTMLElement>('.cf-calendar__year-options'),
    root.querySelector<HTMLElement>('[data-kind="year"][tabindex="0"]'),
  ];
  if (years && year) {
    years.scrollTop = year.offsetTop - (years.clientHeight - year.offsetHeight) / 2;
  }
  root.querySelector<HTMLElement>(`[data-kind="${wanted}"][tabindex="0"]`)?.focus({ preventScroll: true });
}

/** Moves the focus from one month or year to another with the arrow keys, Home, End, Page Up and Page Down. */
export function moveInChoice(event: KeyboardEvent, option: HTMLElement): void {
  const options = [...(option.parentElement?.querySelectorAll<HTMLElement>('[data-choose]') ?? [])];
  const place = placeAfter(event.key, options.indexOf(option), options.length, option.dataset['kind'] === 'month' ? 2 : 1);
  if (place !== undefined) {
    event.preventDefault();
    options[place]?.focus();
  }
}
