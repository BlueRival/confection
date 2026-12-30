// The fields of a form as they stand in the page: which there are, their names and labels, and what the form sets on them.
import type { AnswerKind } from '../../../shared/form-rules/check-answer';

/** A field in the page. A field of the library says itself what is wrong with it. */
export type FieldElement = HTMLElement & {
  readonly getProblem?: () => Promise<string>;
  readonly showProblems?: () => Promise<string[]>;
};

/** A field by the name it is sent under. Native radio buttons and checkboxes of one name are one field. */
export interface FormField {
  readonly name: string;
  readonly elements: readonly FieldElement[];
}

const NATIVE = 'input, select, textarea';
const NO_ANSWER = 'input:is([type="submit"], [type="reset"], [type="button"], [type="image"], [type="hidden"])';
const GROUP = 'data-field';
const WRAPPER = 'cf-form-field';

// An element of the library that takes an answer says whether it needs one, or checks its own fields.
const takesAnswer = (element: Element): boolean =>
  element.matches(NATIVE) ? !element.matches(NO_ANSWER) : element.localName.includes('-') && ('required' in element || 'showProblems' in element);

const nameOf = (element: Element): string => element.getAttribute('name') ?? '';

/** The fields between the tags, in their order. A field inside another one, such as an option, is part of that one. */
export function fieldsIn(host: HTMLElement): FormField[] {
  const found = [...host.querySelectorAll<FieldElement>(`${NATIVE}, [name], cf-address-entry`)].filter(takesAnswer);
  const all = new Set<Element>(found);
  const isInner = (element: HTMLElement): boolean => {
    for (let at = element.parentElement; at !== null && at !== host; at = at.parentElement) {
      if (all.has(at)) {
        return true;
      }
    }
    return false;
  };
  const byName = new Map<string, FieldElement[]>();
  for (const element of found.filter((one) => !isInner(one) && (nameOf(one) !== '' || 'showProblems' in one))) {
    const name = nameOf(element) || element.localName;
    byName.set(name, [...(byName.get(name) ?? []), element]);
  }
  return [...byName].map(([name, elements]) => ({ name, elements }));
}

/** The groups of a name: the elements with that name in `data-field`. */
export const groupsNamed = (host: HTMLElement, name: string): HTMLElement[] =>
  [...host.querySelectorAll<HTMLElement>(`[${GROUP}]`)].filter((element) => element.getAttribute(GROUP) === name);

/** The names of the groups that an element is in. */
export function groupsAround(host: HTMLElement, element: HTMLElement): string[] {
  const names: string[] = [];
  for (let at: HTMLElement | null = element; at !== null && at !== host; at = at.parentElement) {
    names.push(at.getAttribute(GROUP) ?? '');
  }
  return names.filter((name) => name !== '');
}

const labelsOf = (element: HTMLElement): HTMLElement[] =>
  'labels' in element && element.labels instanceof NodeList
    ? [...element.labels].filter((one): one is HTMLElement => one instanceof HTMLElement)
    : [];

/** What disappears with a field: the field with everything that names it. */
export const partsOf = ({ elements }: FormField): HTMLElement[] =>
  elements.flatMap((element) => {
    const wrapper = element.closest<HTMLElement>(WRAPPER);
    return wrapper ? [wrapper] : [element, ...labelsOf(element)];
  });

const wordsOf = (element: Element | null | undefined): string => (element?.textContent ?? '').replace(/\s+/g, ' ').trim();
const settingOf = (element: Element | null, name: 'label' | 'error'): string => {
  const value: string | undefined = element && name in element ? Reflect.get(element, name) : undefined;
  return typeof value === 'string' ? value : '';
};

/** The label of a field, or its name when it has none. */
export function labelOf({ name, elements }: FormField): string {
  const [first] = elements;
  if (!first) {
    return name;
  }
  const isOneOfMany = elements.length > 1 || first.matches('input[type="radio"]');
  const own = isOneOfMany ? wordsOf(first.closest('fieldset')?.querySelector('legend')) : wordsOf(labelsOf(first)[0]);
  return settingOf(first, 'label') || settingOf(first.closest(WRAPPER), 'label') || own || (first.getAttribute('aria-label') ?? '') || name;
}

const isOn = (element: HTMLElement, name: 'required'): boolean => name in element && Reflect.get(element, name) === true;
export const isMarkedRequired = ({ elements }: FormField): boolean => elements.some((element) => isOn(element, 'required'));

/** How a field is answered: with a text, a choice, or one box. */
export function kindOf({ elements }: FormField): AnswerKind {
  const [first] = elements;
  if (!first) {
    return 'text';
  }
  if ((first.matches('input[type="checkbox"]') && elements.length === 1) || /-(?:checkbox|switch)$/.test(first.localName)) {
    return 'box';
  }
  const isChoice = first.matches('select, input:is([type="radio"], [type="checkbox"], [type="file"])');
  return isChoice || /-(?:select|combobox|multiselect|radio-group|checkbox-group|file-upload|rating-input)$/.test(first.localName)
    ? 'choice'
    : 'text';
}

/** Sets attributes on elements of the page and takes off only those that it set, so what the page wrote stays. */
export class OwnAttributes {
  private readonly mine = new WeakMap<Element, Set<string>>();

  /** Turns an attribute on or off. True when that changed the element. */
  put(element: Element, name: string, on: boolean, value = ''): boolean {
    const mine = this.mine.get(element) ?? new Set<string>();
    if (on === element.hasAttribute(name) || (!on && !mine.has(name))) {
      return false;
    }
    if (on) {
      element.setAttribute(name, value);
      mine.add(name);
    } else {
      element.removeAttribute(name);
      mine.delete(name);
    }
    this.mine.set(element, mine);
    return true;
  }
}

/** The messages at the fields. A field of the library shows its own. Beside a native one the form puts a message and ties it to the field. */
export class FieldMessages {
  private readonly added = new Map<HTMLElement, HTMLElement>();
  private readonly attributes = new OwnAttributes();

  show(field: FormField, message: string): void {
    const [first] = field.elements;
    const target = [first, first?.closest(WRAPPER)].find((element) => element && 'error' in element);
    if (target) {
      Reflect.set(target, 'error', message);
    } else if (first) {
      this.write(field, first, message);
    }
  }

  private write(field: FormField, first: HTMLElement, message: string): void {
    const old = this.added.get(first);
    const id = `${field.name}-error`;
    for (const element of field.elements) {
      this.attributes.put(element, 'aria-invalid', message !== '', 'true');
      this.attributes.put(element, 'aria-describedby', message !== '', id);
    }
    if (message === '') {
      old?.remove();
      this.added.delete(first);
      return;
    }
    const line = old ?? document.createElement('cf-inline-message');
    line.id = id;
    line.setAttribute('variant', 'error');
    line.toggleAttribute('plain', true);
    line.textContent = message;
    if (!old) {
      (first.closest('label') ?? first).before(line);
      this.added.set(first, line);
    }
  }
}
