// What every component promises in its docs, checked the same way for each one from its samples: the parts and the slots it declares are rendered and
// no other part is, each setting changes what it renders, and each class of its stylesheet is used.
// A spec file calls checkContract once. What its samples cannot show, it names in the exceptions and tests itself; an exception that the samples do
// show fails, so the list stays true.
import fs from 'node:fs';
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { mount, rendered } from './mount.ts';
import type { Sample } from './sample.ts';
import { SPEC_ROOT } from './spec-root.ts';

const valueSchema = z.object({ type: z.string(), value: z.string().optional() });
const settingSchema = z.object({ name: z.string(), attr: z.string().optional(), values: z.array(valueSchema) });
const namedSchema = z.object({ name: z.string(), docs: z.string() });
const componentSchema = z.object({ tag: z.string(), props: z.array(settingSchema), parts: z.array(namedSchema), slots: z.array(namedSchema) });
const docsSchema = z.object({ components: z.array(componentSchema) });
type Setting = z.infer<typeof settingSchema>;
type Component = z.infer<typeof componentSchema>;

/** What the samples of an element cannot show, by kind. The spec file of the element tests each of these itself. */
export interface Exceptions {
  readonly parts?: readonly string[];
  readonly slots?: readonly string[];
  readonly settings?: readonly string[];
  readonly classes?: readonly string[];
}

/** A rendered component: the names it shows, and the text of everything it renders. */
interface Shown {
  readonly parts: ReadonlySet<string>;
  readonly slots: ReadonlySet<string>;
  readonly classes: ReadonlySet<string>;
  readonly text: string;
}

let docs: ReadonlyMap<string, Component> | undefined;

function componentOf(tag: string): Component {
  docs ??= new Map(docsSchema.parse(JSON.parse(fs.readFileSync(path.join(SPEC_ROOT, 'docs.json'), 'utf8'))).components.map((one) => [one.tag, one]));
  const found = docs.get(tag);
  if (found === undefined) throw new Error(`The docs declare no component <${tag}>`);
  return found;
}

const words = (value: string | null): string[] => (value ?? '').split(/\s+/).filter((word) => word !== '');

// The custom element whose render holds the node: the nearest one above it, or null at the top of a shadow root.
function ownerOf(node: Element): Element | null {
  let at = node.parentElement;
  while (at !== null && !at.localName.includes('-')) at = at.parentElement;
  return at;
}

// The names the attribute holds on the elements the host renders itself, not on those that a component inside it renders without a shadow root.
function namesIn(host: Element, roots: readonly ParentNode[], attribute: string): Set<string> {
  const own = (one: Element): boolean => [null, host].includes(ownerOf(one));
  return new Set(roots.flatMap((root) => [...root.querySelectorAll(`[${attribute}]`)].filter(own).flatMap((one) => words(one.getAttribute(attribute)))));
}

function shown(host: HTMLElement, without = ''): Shown {
  const shadow = host.shadowRoot;
  const roots = shadow === null ? [host] : [host, shadow];
  const slots = new Set(shadow === null ? [] : [...shadow.querySelectorAll('slot')].map((slot) => slot.getAttribute('name') ?? ''));
  const attributes = [...host.attributes].filter((one) => one.name !== without).map((one) => `${one.name}=${one.value}`);
  return { parts: namesIn(host, roots, 'part'), slots, classes: new Set([...host.classList, ...namesIn(host, roots, 'class')]), text: `${attributes.join(' ')}|${shadow?.innerHTML ?? ''}|${host.innerHTML}` };
}

// Puts the sample on the page with its settings, and with the settings of the components inside it, and waits until it has rendered them.
async function mountSample(sample: Sample): Promise<HTMLElement> {
  const html = sample.tag === undefined ? `<div>${sample.html}</div>` : `<${sample.tag}>${sample.html}</${sample.tag}>`;
  const host = await mount(html, (holder) => {
    const top = holder.firstElementChild;
    for (const [name, value] of Object.entries(sample.settings ?? {})) if (top !== null) Reflect.set(top, name, value);
    for (const [inner, settings] of Object.entries(sample.inner ?? {})) {
      const component = holder.querySelector(`[data-inner="${inner}"]`);
      for (const [name, value] of Object.entries(settings)) if (component !== null) Reflect.set(component, name, value);
    }
  });
  await rendered();
  return host;
}

/** The values a setting can be changed to that are not its value now: each value it lists, the other of a yes or no, or a changed number or text. */
export function otherValues(setting: Setting, now: unknown): unknown[] {
  const types = new Set(setting.values.map((one) => one.type));
  const listed = setting.values.flatMap((one) => (one.value === undefined ? [] : [one.value]));
  if (listed.length > 0) return listed.filter((value) => value !== now);
  if (types.has('boolean')) return [now !== true];
  if (types.has('number')) return [typeof now === 'number' ? now + 1 : 1];
  if (types.has('string')) return [`${typeof now === 'string' ? now : ''} changed`];
  return [];
}

async function changedBy(sample: Sample, setting: Setting, value: unknown): Promise<Shown> {
  const host = await mountSample(sample);
  Reflect.set(host, setting.name, value);
  await rendered();
  return shown(host, setting.attr);
}

const missing = (wanted: Iterable<string>, have: ReadonlySet<string>): string[] => [...wanted].filter((name) => !have.has(name)).sort();
const union = (sets: readonly ReadonlySet<string>[]): Set<string> => new Set(sets.flatMap((one) => [...one]));

/** What one setting does to the first sample of its component: what it renders after each other value. */
interface SettingResult {
  readonly before: Shown;
  readonly after: readonly Shown[];
}

async function settingResult(sample: Sample, setting: Setting): Promise<SettingResult> {
  const host = await mountSample(sample);
  const before = shown(host, setting.attr);
  const values = otherValues(setting, Reflect.get(host, setting.name));
  const after: Shown[] = [];
  for (const value of values) after.push(await changedBy(sample, setting, value));
  return { before, after };
}

/** Everything the samples of an element show: each sample as it is, and the first sample of each component after each change of each setting. */
interface Seen {
  readonly byTag: Map<string, Shown[]>;
  readonly settings: Map<string, SettingResult>;
}

async function see(samples: readonly Sample[]): Promise<Seen> {
  const seen: Seen = { byTag: new Map(), settings: new Map() };
  for (const sample of samples) {
    const tag = sample.tag ?? '';
    seen.byTag.set(tag, [...(seen.byTag.get(tag) ?? []), shown(await mountSample(sample))]);
  }
  for (const sample of firstOfEachTag(samples)) {
    for (const setting of componentOf(sample.tag ?? '').props) seen.settings.set(`${sample.tag ?? ''} ${setting.name}`, await settingResult(sample, setting));
  }
  return seen;
}

function firstOfEachTag(samples: readonly Sample[]): Sample[] {
  return samples.filter((sample, index) => sample.tag !== undefined && samples.findIndex((other) => other.tag === sample.tag) === index);
}

const SHEET_CLASS = /\.(bx-[a-z0-9_-]+)/g;

/** The classes the stylesheets of the folder style, other than those of the host, each once, in order of name. */
export function sheetClasses(folder: string): string[] {
  const sheets = fs.readdirSync(folder).filter((name) => name.endsWith('.css') && !name.endsWith('.host.css'));
  const text = sheets.map((name) => fs.readFileSync(path.join(folder, name), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')).join('\n');
  return [...new Set([...text.matchAll(SHEET_CLASS)].map((found) => found[1] ?? ''))].sort();
}

function allShown(seen: Seen): Shown[] {
  return [...[...seen.byTag.values()].flat(), ...[...seen.settings.values()].flatMap((result) => result.after)];
}

function describeNames(kind: 'parts' | 'slots', component: Component, shownOf: () => readonly Shown[], excepted: readonly string[]): void {
  // The docs list a part they find in the render even when no @part line declares it, with an empty description, so only a described name is declared.
  const declared = component[kind].filter((one) => one.docs !== '').map((one) => one.name);
  const word = kind === 'parts' ? 'part' : 'slot';
  it(`renders each ${word} it declares in its samples`, () => {
    expect(missing(declared, union(shownOf().map((one) => one[kind])))).toEqual(excepted.filter((name) => declared.includes(name)).sort());
  });
  if (kind === 'parts') {
    it('renders no part that it does not declare', () => {
      expect(missing(union(shownOf().map((one) => one.parts)), new Set(declared))).toEqual([]);
    });
  }
}

function describeSettings(component: Component, resultOf: (name: string) => SettingResult, excepted: readonly string[]): void {
  for (const setting of component.props) {
    const label = `setting ${setting.name}`;
    if (excepted.includes(setting.name)) {
      it(`${label} has a value that changes nothing its first sample shows, so the spec file tests it`, () => {
        const result = resultOf(setting.name);
        expect(result.after.some((one) => one.text === result.before.text)).toBe(true);
      });
      continue;
    }
    if (otherValues(setting, undefined).length === 0) continue;
    it(`${label} changes what it renders, for each value`, () => {
      const result = resultOf(setting.name);
      expect(result.after.filter((one) => one.text === result.before.text).length).toBe(0);
    });
  }
}

/**
 * The checks of what an element promises, from its samples. The folder is the folder of the element, which holds its stylesheets. Each exception is
 * something the samples cannot show; the spec file of the element tests it itself.
 */
export function checkContract(folder: string, samples: readonly Sample[], exceptions: Exceptions = {}): void {
  let seen: Seen = { byTag: new Map(), settings: new Map() };
  describe('what it promises', () => {
    beforeAll(async () => {
      seen = await see(samples);
    });
    for (const sample of firstOfEachTag(samples)) {
      const tag = sample.tag ?? '';
      const component = componentOf(tag);
      describe(`<${tag}>`, () => {
        describeNames('parts', component, () => seen.byTag.get(tag) ?? [], exceptions.parts ?? []);
        describeNames('slots', component, () => seen.byTag.get(tag) ?? [], exceptions.slots ?? []);
        describeSettings(component, (name) => seen.settings.get(`${tag} ${name}`) ?? emptyResult(), exceptions.settings ?? []);
      });
    }
    it('uses each class of its stylesheet', () => {
      expect(missing(sheetClasses(folder), union(allShown(seen).map((one) => one.classes)))).toEqual([...(exceptions.classes ?? [])].sort());
    });
  });
}

const NOTHING: Shown = { parts: new Set(), slots: new Set(), classes: new Set(), text: '' };
const emptyResult = (): SettingResult => ({ before: NOTHING, after: [] });
