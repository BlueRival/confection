// Helpers for a component that reads its own children: which slots hold content, and child tags that describe items.
import { forceUpdate } from '@stencil/core';
import { mutationObserver } from './observers';

/** True for a slot tag. A page drawn on a server has no slot tags of this kind, so the answer there is no. */
export const isSlot = (node: EventTarget | null | undefined): node is HTMLSlotElement =>
  typeof HTMLSlotElement !== 'undefined' && node instanceof HTMLSlotElement;

const ELEMENT = 1;
const TEXT = 3;

const isWords = (node: Node): boolean => node.nodeType === TEXT && (node.textContent ?? '').trim() !== '';

// Tells a component which of its slots hold content, so it draws a region only when the region has something in it.
// A component creates one watcher: `private readonly slots = new SlotWatcher(() => this.host);`, and calls
// `this.slots.connect()` in connectedCallback and `this.slots.disconnect()` in disconnectedCallback. In render(),
// `this.slots.has('footer')` is true when a child with `slot="footer"` exists, and `this.slots.has()` is true when the
// default slot holds an element or text. The watcher asks for a new render when children are added, removed, or moved to
// another slot, so a region appears and disappears as a framework fills the component.
export class SlotWatcher {
  private readonly hostOf: () => HTMLElement;
  // Two observers, because a second observe() on the same target replaces the options of the first.
  private readonly children = mutationObserver(() => forceUpdate(this.hostOf()));
  private readonly slotAttributes = mutationObserver(() => forceUpdate(this.hostOf()));

  constructor(hostOf: () => HTMLElement) {
    this.hostOf = hostOf;
  }

  connect(): void {
    this.children.observe(this.hostOf(), { childList: true });
    this.slotAttributes.observe(this.hostOf(), { attributes: true, attributeFilter: ['slot'], subtree: true });
  }

  disconnect(): void {
    this.children.disconnect();
    this.slotAttributes.disconnect();
  }

  has(name = ''): boolean {
    return [...this.hostOf().childNodes].some((node) =>
      node instanceof Element ? (node.getAttribute('slot') ?? '') === name : !name && isWords(node),
    );
  }

  /** Whether the default slot holds text of its own, outside any element. Such content is a sentence and flows as one; other content is a list of blocks. */
  hasText(): boolean {
    return [...this.hostOf().childNodes].some(isWords);
  }
}

/** Gives each child the slot name of its place, and leaves a child that has it alone, so that naming again changes nothing. */
export const nameSlots = (children: readonly Element[], nameOf: (index: number) => string): void => {
  children.forEach((child, index) => {
    if (child.getAttribute('slot') !== nameOf(index)) {
      child.setAttribute('slot', nameOf(index));
    }
  });
};

// A parent tag that draws the items its child tags describe, such as `cf-key-value-list` with its rows. The parent
// creates one: `private readonly items = new ChildItems(() => this.host, 'cf-key-value-list-row', 'row');`, and calls
// `connect()` in connectedCallback and `disconnect()` in disconnectedCallback. In render(), `this.items.elements` is the
// list of child tags, and the parent draws each one with `<slot name={this.items.slotName(i)}>` where the child's content
// belongs. The parent gives each child that slot name itself, so the author writes none. The parent draws again when a
// child is added, removed, or changes an attribute.
export class ChildItems {
  private readonly hostOf: () => HTMLElement;
  private readonly tag: string;
  private readonly prefix: string;
  // Two observers, because a second observe() on the same target replaces the options of the first.
  private readonly children = mutationObserver(() => forceUpdate(this.hostOf()));
  private readonly attributes = mutationObserver((records) => {
    if (records.some((record) => record.attributeName !== 'slot' && this.isItem(record.target))) {
      forceUpdate(this.hostOf());
    }
  });

  constructor(hostOf: () => HTMLElement, tag: string, prefix = 'item') {
    this.hostOf = hostOf;
    this.tag = tag;
    this.prefix = prefix;
  }

  private isItem(node: Node): boolean {
    return node.nodeType === ELEMENT && node instanceof Element && node.localName === this.tag;
  }

  connect(): void {
    this.children.observe(this.hostOf(), { childList: true });
    this.attributes.observe(this.hostOf(), { attributes: true, subtree: true });
  }

  disconnect(): void {
    this.children.disconnect();
    this.attributes.disconnect();
  }

  slotName(index: number): string {
    return `${this.prefix}-${index}`;
  }

  // The child tags, in order. Each one is given the slot name of its place, which is the one change this makes to the page.
  get elements(): Element[] {
    const list = [...this.hostOf().children].filter((child) => child.localName === this.tag);
    nameSlots(list, (index) => this.slotName(index));
    return list;
  }
}

// A child tag that only describes one item, such as `cf-key-value-list-row`, draws nothing itself: the parent draws the
// item, and puts the content between the child's tags where it belongs. Such a component has no shadow root, returns
// nothing from render(), and calls this in componentDidRender, so the parent draws again when one of its settings changes.
export const redrawParent = (item: HTMLElement): void => {
  if (item.parentElement) {
    forceUpdate(item.parentElement);
  }
};

// The text of a setting of a child tag, from its property when the tag is defined, and from the attribute when it is not yet.
export const itemText = (element: Element, name: string): string => {
  const property = name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
  const value = property in element ? Reflect.get(element, property) : undefined;
  return typeof value === 'string' ? value : (element.getAttribute(name) ?? '');
};
