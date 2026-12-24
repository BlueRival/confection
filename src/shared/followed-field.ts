import { FIELD_DRAWN } from './drawn';

// A field that another element reads as the user types: the characters left under it, or the rules it meets. The element
// names the field with its `for` setting, or wraps the field in its slot.
const FIELDS = 'input, textarea, cf-text-input, cf-textarea, cf-password-input';

export class FollowedField {
  element: Element | null = null;
  private readonly heard = (): void => this.onChange(true);
  private readonly drawn = (): void => this.onChange(false);

  // `host` is a function because the host does not exist yet when a server draws the element. `onChange` is told whether
  // the user typed, or the field was found or drew itself.
  constructor(
    private readonly host: () => HTMLElement,
    private readonly onChange: (typed: boolean) => void,
  ) {}

  get value(): string {
    const field = this.element;
    return field && 'value' in field && typeof field.value === 'string' ? field.value : '';
  }

  attach(id?: string): void {
    const field = this.find(id);
    if (field !== this.element) {
      this.detach();
      this.element = field;
      field?.addEventListener('input', this.heard);
      field?.addEventListener('change', this.heard);
      field?.addEventListener(FIELD_DRAWN, this.drawn);
    }
    this.onChange(false);
  }

  detach(): void {
    this.element?.removeEventListener('input', this.heard);
    this.element?.removeEventListener('change', this.heard);
    this.element?.removeEventListener(FIELD_DRAWN, this.drawn);
    this.element = null;
  }

  private find(id?: string): Element | null {
    const host = this.host();
    if (id) {
      // The root of an element that is on a page is the document or a shadow root.
      const root = host.getRootNode();
      return host.isConnected && (root instanceof Document || root instanceof ShadowRoot) ? root.getElementById(id) : null;
    }
    for (const el of host.shadowRoot?.querySelector('slot')?.assignedElements({ flatten: true }) ?? []) {
      if (el.matches(`${FIELDS}, [name]`)) {
        return el;
      }
      const inner = el.querySelector(FIELDS);
      if (inner) {
        return inner;
      }
    }
    return null;
  }
}
