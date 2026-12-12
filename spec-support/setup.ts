// What every spec file starts with. The DOM of the spec files (happy-dom) has no form internals, so an element gets a mock of them: it keeps the value
// and the validity that the element sets, and names the form the element is in. A spec reads them with internalsOf.
import { BUILD } from '@stencil/core/internal/app-data';
import { afterEach } from 'vitest';

// The shared Stencil runtime of the spec files starts with two parts off that a build of the library turns on, because its components use them: the
// conversion of an attribute to a setting (@AttrDeserialize) and form elements.
Object.assign(BUILD, { deserializer: true, formAssociated: true });

/** The mock of the form internals of one element: what the element set last. */
export interface InternalsMock {
  role: string | null;
  readonly form: HTMLFormElement | null;
  value: unknown;
  validity: Readonly<Record<string, boolean>>;
  validationMessage: string;
  setFormValue(value: unknown): void;
  setValidity(flags?: Readonly<Record<string, boolean>>, message?: string): void;
}

const mocks = new WeakMap<HTMLElement, InternalsMock>();

function mockOf(host: HTMLElement): InternalsMock {
  return {
    role: null,
    get form() {
      return host.closest('form');
    },
    value: null,
    validity: {},
    validationMessage: '',
    setFormValue(value) {
      this.value = value;
    },
    setValidity(flags = {}, message = '') {
      this.validity = flags;
      this.validationMessage = message;
    },
  };
}

/** The mock of the form internals that an element attached. */
export function internalsOf(host: HTMLElement): InternalsMock {
  const mock = mocks.get(host);
  if (mock === undefined) throw new Error(`<${host.localName}> attached no form internals`);
  return mock;
}

Object.defineProperty(HTMLElement.prototype, 'attachInternals', {
  configurable: true,
  value(this: HTMLElement): InternalsMock {
    const mock = mockOf(this);
    mocks.set(this, mock);
    return mock;
  },
});

// The page computes no layout. Every element says it is as wide as a page, so a drawing that follows the width of its element is drawn.
export const PAGE_WIDTH = 900;
Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => PAGE_WIDTH });

afterEach(() => {
  document.body.replaceChildren();
});
