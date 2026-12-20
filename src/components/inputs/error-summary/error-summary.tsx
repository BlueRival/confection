// A box at the top of a form that lists every error, each as a link to its field. It renders the error summary inside its shadow root.
import { Component, Element, Method, Prop, Watch, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';

/**
 * A box at the top of a form that lists every error, each as a link to its field. It takes focus when errors
 * appear, so a screen reader reads the problem first.
 *
 * @fires cf-select-error - When the user activates an error link. Cancelable. Detail: `{ href, message }`. Cancel it to
 *   handle the move to the field yourself.
 * @part summary - The box. It has the alert role and takes focus.
 * @part heading - The heading.
 * @part list - The list of errors.
 * @part link - One error link.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-error-summary',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'error-summary.css', 'error-summary.host.css'],
  shadow: true,
})
export class CfErrorSummary {
  @Element() host!: HTMLElement;

  /** The text of the heading. Without it, the text `problem` of the language of the page: "There is a problem" in English. */
  @Prop() heading?: string;
  /** The errors to list. Each has the href of its field and the message. Set as a property, not an attribute. */
  @Prop() errors: Array<{ href: string; message: string }> = [];
  /** When the user activates an error link. Cancelable. Detail: `{ href, message }`. Cancel it to handle the move to the field yourself. */
  @Event({ eventName: 'cf-select-error', bubbles: true, composed: true, cancelable: true }) cfSelectError!: EventEmitter<{
    href: string;
    message: string;
  }>;

  private focusWanted = false;

  get hasErrors(): boolean {
    return (this.errors ?? []).length > 0;
  }

  /** Moves focus to the summary box. The page calls this after a failed submit that leaves the same summary in place. */
  @Method()
  async focusSummary(): Promise<void> {
    this.host.shadowRoot?.querySelector<HTMLElement>('[part="summary"]')?.focus();
  }

  @Watch('errors')
  onErrorsChange(): void {
    this.focusWanted = true;
  }

  componentWillLoad(): void {
    this.focusWanted = this.hasErrors;
  }

  componentWillRender(): void {
    this.host.toggleAttribute('has-errors', this.hasErrors);
  }

  // Focus moves to the summary on its first render with errors, and again each time a new list of errors is set.
  componentDidRender(): void {
    const wanted = this.focusWanted;
    this.focusWanted = false;
    if (wanted && this.hasErrors) {
      void this.focusSummary();
    }
  }

  // The element an error link points to, found by id in the same tree as the summary, then in the document.
  private findTarget(href: string): HTMLElement | null {
    const id = decodeURIComponent(href.replace(/^#/, ''));
    const root = this.host.getRootNode();
    const local = root instanceof Document || root instanceof ShadowRoot ? root.getElementById(id) : null;
    return local ?? document.getElementById(id);
  }

  private scrollTarget(target: HTMLElement): HTMLElement {
    const labels: unknown = Reflect.get(target, 'labels');
    const first = labels instanceof NodeList ? labels[0] : undefined;
    return first instanceof HTMLElement ? first : target;
  }

  private handleClick(event: Event, error: { href: string; message: string }): void {
    const proceed = !this.cfSelectError.emit({ href: error.href, message: error.message }).defaultPrevented;
    event.preventDefault();
    if (!proceed) {
      return;
    }
    const target = this.findTarget(error.href);
    if (!target) {
      return;
    }
    // A cf-* control delegates focus to the control inside it. Its host holds the label, so the host is scrolled to.
    target.focus({ preventScroll: true });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.scrollTarget(target).scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }

  render() {
    if (!this.hasErrors) {
      return null;
    }
    return (
      <div part="summary" class="cf-error-summary" role="alert" tabindex={-1} aria-labelledby="heading">
        <div class="cf-error-summary__header">
          <Icon name="error" class="cf-error-summary__icon" />
          <h2 part="heading" class="cf-error-summary__heading" id="heading">
            {this.heading ?? textOf(this.host, 'problem')}
          </h2>
        </div>
        <ul part="list" class="cf-error-summary__list" role="list">
          {this.errors.map((error) => (
            <li>
              <a part="link" class="cf-error-summary__link" href={error.href} onClick={(event: Event) => this.handleClick(event, error)}>
                {error.message}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
