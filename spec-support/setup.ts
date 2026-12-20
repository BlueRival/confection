// What every spec file starts with. The DOM of the spec files (happy-dom) has no form internals, so an element gets a mock of them: it keeps the value
// and the validity that the element sets, and names the form the element is in. A spec reads them with internalsOf.
import { BUILD } from '@stencil/core/internal/app-data';
import { afterAll, afterEach } from 'vitest';
import type { FormValue } from '../src/shared/form-state.ts';

// The shared Stencil runtime of the spec files starts with two parts off that a build of the library turns on, because its components use them: the
// conversion of an attribute to a setting (@AttrDeserialize) and form elements.
Object.assign(BUILD, { deserializer: true, formAssociated: true });

/** The mock of the form internals of one element: what the element set last. */
export interface InternalsMock {
  role: string | null;
  readonly form: HTMLFormElement | null;
  value: FormValue;
  /** What a browser would give back to the element when it restores the form: the state, or the value when no state was given. */
  state: FormValue;
  validity: Readonly<Record<string, boolean>>;
  validationMessage: string;
  setFormValue(value: FormValue, state?: FormValue): void;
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
    state: null,
    validity: {},
    validationMessage: '',
    setFormValue(value, state) {
      this.value = value;
      this.state = state === undefined ? value : state;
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
  if (mock === undefined) {
    throw new Error(`<${host.localName}> attached no form internals`);
  }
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

// The DOM classes belong to the worker, not to the page of one file: what a file leaves on them reaches the files that run after it. So a file
// that leaves a mock on one fails here by its name, and the class is put back for the next file.
const SHARED = [Element.prototype, HTMLElement.prototype];
const atStart = SHARED.map((proto) => Object.getOwnPropertyDescriptors(proto));

function putBack(proto: object, before: PropertyDescriptorMap): string[] {
  const now: PropertyDescriptorMap = Object.getOwnPropertyDescriptors(proto);
  const left = [...new Set([...Object.keys(now), ...Object.keys(before)])].filter(
    (name) => now[name]?.value !== before[name]?.value || now[name]?.get !== before[name]?.get,
  );
  for (const name of left) {
    const descriptor = before[name];
    if (descriptor) {
      Object.defineProperty(proto, name, descriptor);
    } else {
      Reflect.deleteProperty(proto, name);
    }
  }
  return left;
}

afterEach(() => {
  document.body.replaceChildren();
});

afterAll(() => {
  const left = SHARED.flatMap((proto, index) => putBack(proto, atStart[index] ?? {}));
  if (left.length > 0) {
    throw new Error(`This file leaves a mock on the DOM classes that the next file uses: ${left.join(', ')}`);
  }
});
