// The box at the top of a form that lists every problem, each as a link to its field. The elements that draw it are the form, the multi-step form and the
// page that shows the answers. Its styles are in error-summary.css.
import { h } from '@stencil/core';
import type { FunctionalComponent } from '@stencil/core';
import { Icon } from '../icon/icon';

/** One problem in the summary: the address of its field and the message. */
export interface SummaryError {
  readonly href: string;
  readonly message: string;
}

interface SummaryProps {
  readonly heading: string;
  readonly errors: readonly SummaryError[];
  readonly onPick: (error: SummaryError) => void;
}

const BOX = '.cf-error-summary';

/** Moves the focus to the summary of an element, so a screen reader reads the problems first. */
export const focusSummary = (host: HTMLElement): void => host.shadowRoot?.querySelector<HTMLElement>(BOX)?.focus();

// The label of a native field stands above it, so that is what has to be seen.
function placeOf(field: HTMLElement): HTMLElement {
  const label = 'labels' in field && field.labels instanceof NodeList ? field.labels[0] : undefined;
  return label instanceof HTMLElement ? label : field;
}

/** Puts a person into the field of a problem. */
export function goToField(field: HTMLElement): void {
  field.focus({ preventScroll: true });
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  placeOf(field).scrollIntoView({ block: 'center', behavior: isCalm ? 'auto' : 'smooth' });
}

/** The element that an address such as `#email` names: in the same tree as the host, and else in the document. */
export function fieldAt(host: HTMLElement, href: string): HTMLElement | null {
  const id = decodeURIComponent(href.replace(/^#/, ''));
  const root = host.getRootNode();
  const local = root instanceof Document || root instanceof ShadowRoot ? root.getElementById(id) : null;
  return local ?? document.getElementById(id);
}

/** The summary, or nothing when there is no problem. */
export const ErrorSummary: FunctionalComponent<SummaryProps> = ({ heading, errors, onPick }) =>
  errors.length === 0 ? null : (
    <div part="error-summary" class="cf-error-summary" role="alert" tabindex={-1} aria-labelledby="error-summary-heading">
      <div class="cf-error-summary__header">
        <Icon name="error" class="cf-error-summary__icon" />
        <h2 class="cf-error-summary__heading" id="error-summary-heading">
          {heading}
        </h2>
      </div>
      <ul class="cf-error-summary__list" role="list">
        {errors.map((error) => (
          <li>
            <a
              class="cf-error-summary__link"
              href={error.href}
              onClick={(event: Event) => {
                event.preventDefault();
                onPick(error);
              }}
            >
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
