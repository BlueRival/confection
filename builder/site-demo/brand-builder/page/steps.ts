// The steps of the brand builder: a row of numbered buttons, one step on show, and Back and Next under it. Every step can be opened at any time.
import { make } from './dom.ts';

export interface Step {
  readonly id: string;
  /** The name on the button. */
  readonly label: string;
  /** The question that the step asks. */
  readonly title: string;
  readonly body: HTMLElement;
}

interface Drawn {
  readonly button: HTMLElement;
  /** The number of the step, which becomes a check mark once the visitor is past it. */
  readonly number: HTMLElement;
  readonly panel: HTMLElement;
  readonly heading: HTMLElement;
}

function drawnOf(steps: readonly Step[], index: number, go: (index: number) => void): Drawn {
  const { id, label, title, body } = steps[index] ?? { id: '', label: '', title: '', body: make('div') };
  const number = make('span', { className: 'builder__step-number', ariaHidden: 'true' }, String(index + 1));
  const button = make('button', { type: 'button', className: 'builder__step' }, number, label);
  button.addEventListener('click', () => go(index));
  // The heading takes the focus when its step opens, so a screen reader says where the visitor is.
  const heading = make('h2', { className: 'builder__question', tabIndex: -1 }, title);
  const [before, after] = [steps[index - 1], steps[index + 1]];
  const back = before === undefined ? [] : [make('cf-button', { variant: 'secondary', iconStart: 'arrow-left' }, 'Back')];
  const next = after === undefined ? [] : [make('cf-button', { iconEnd: 'arrow-right' }, `Next: ${after.label}`)];
  back[0]?.addEventListener('click', () => go(index - 1));
  next[0]?.addEventListener('click', () => go(index + 1));
  const foot = make('div', { className: 'builder__foot' }, make('span', {}, ...back), make('span', {}, ...next));
  const panel = make('section', { className: 'builder__panel', id: `step-${id}`, hidden: true }, heading, body, foot);
  panel.setAttribute('aria-label', label);
  return { button, number, panel, heading };
}

/** Draws the steps into the row of buttons and into the form, and opens the first. It tells which step is on show. */
export function makeSteps(
  steps: readonly Step[],
  places: { readonly row: HTMLElement; readonly form: HTMLElement },
  shown: (id: string) => void,
): void {
  let drawn: readonly Drawn[] = [];
  const open = (index: number): void => {
    for (const [place, { button, number, panel }] of drawn.entries()) {
      const done = place < index;
      panel.hidden = place !== index;
      button.classList.toggle('builder__step--done', done);
      number.textContent = done ? '' : String(place + 1);
      number.classList.toggle('cf-icon', done);
      number.classList.toggle('cf-icon-check', done);
      if (place === index) {
        button.setAttribute('aria-current', 'step');
      } else {
        button.removeAttribute('aria-current');
      }
    }
    shown(steps[index]?.id ?? '');
  };
  const go = (index: number): void => {
    open(index);
    // The question of the step comes to the top, below what stays in view above it, and takes the focus.
    drawn[index]?.heading.scrollIntoView({ block: 'start' });
    drawn[index]?.heading.focus({ preventScroll: true });
  };
  drawn = steps.map((_, index) => drawnOf(steps, index, go));
  places.row.replaceChildren(make('ol', { className: 'builder__step-list' }, ...drawn.map(({ button }) => make('li', {}, button))));
  places.form.replaceChildren(...drawn.map(({ panel }) => panel));
  open(0);
}
