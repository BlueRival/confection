// What every component promises in its docs, checked the same way for each one from its samples, in three tests: the parts and the slots it declares
// are rendered and no other part is; each setting changes what it renders, and nothing fails while its data is missing or for a value it does not list; each class of its stylesheets is used, and each custom property they read
// exists. A failure names every part, slot, setting, class or property that is wrong.
// A spec file calls checkContract once. What its samples cannot show, it names in the exceptions and tests itself; an exception that the samples do
// show fails, so the list stays true. A setting it names has a value that changes nothing in the first sample.
import { STOPS_EVENTS } from '../src/shared/event-delivery.ts';
import { brokenIn } from './broken-values.ts';
import fs from 'node:fs';
import path from 'node:path';
import { format } from 'node:util';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { rendered } from './mount.ts';
import { mountSample } from './mount-sample.ts';
import type { Sample, SettingValue } from './sample.ts';
import { undefinedProperties } from './sheets.ts';
import { SPEC_ROOT } from './spec-root.ts';

const valueSchema = z.object({ type: z.string(), value: z.string().optional() });
const settingSchema = z.object({ name: z.string(), attr: z.string().optional(), values: z.array(valueSchema) });
const namedSchema = z.object({ name: z.string(), docs: z.string() });
const componentSchema = z.object({
  tag: z.string(),
  props: z.array(settingSchema),
  parts: z.array(namedSchema),
  slots: z.array(namedSchema),
  events: z.array(z.object({ event: z.string(), docs: z.string() })),
  docsTags: z.array(z.object({ name: z.string() })).default([]),
});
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
  if (found === undefined) {
    throw new Error(`The docs declare no component <${tag}>`);
  }
  return found;
}

const words = (value: string | null): string[] => (value ?? '').split(/\s+/).filter((word) => word !== '');

// The custom element whose render holds the node: the nearest one above it, or null at the top of a shadow root. What stands inside an element that renders
// into a shadow root of its own was placed there by the host, so the search goes on above that element.
function ownerOf(node: Element, host: Element): Element | null {
  const renders = (one: Element): boolean => one === host || (one.localName.includes('-') && one.shadowRoot === null);
  let at = node.parentElement;
  while (at !== null && !renders(at)) {
    at = at.parentElement;
  }
  return at;
}

// The names the attribute holds on the elements the host renders itself, not on those that a component inside it renders without a shadow root.
function namesIn(host: Element, roots: readonly ParentNode[], attribute: string): Set<string> {
  const own = (one: Element): boolean => [null, host].includes(ownerOf(one, host));
  return new Set(
    roots.flatMap((root) => [...root.querySelectorAll(`[${attribute}]`)].filter(own).flatMap((one) => words(one.getAttribute(attribute)))),
  );
}

function shown(host: HTMLElement, without = ''): Shown {
  const shadow = host.shadowRoot;
  const roots = shadow === null ? [host] : [host, shadow];
  const slots = new Set(shadow === null ? [] : [...shadow.querySelectorAll('slot')].map((slot) => slot.getAttribute('name') ?? ''));
  const attributes = [...host.attributes].filter((one) => one.name !== without).map((one) => `${one.name}=${one.value}`);
  return {
    parts: namesIn(host, roots, 'part'),
    slots,
    classes: new Set([...host.classList, ...namesIn(host, roots, 'class')]),
    text: `${attributes.join(' ')}|${shadow?.innerHTML ?? ''}|${host.innerHTML}`,
  };
}

/** The values a setting can be changed to that are not its value now: each value it lists, the other of a yes or no, or a changed number or text. */
export function otherValues(setting: Setting, now: SettingValue): SettingValue[] {
  const types = new Set(setting.values.map((one) => one.type));
  const listed = setting.values.flatMap((one) => (one.value === undefined ? [] : [one.value]));
  if (listed.length > 0) {
    return listed.filter((value) => value !== now);
  }
  if (types.has('boolean')) {
    return [now !== true];
  }
  if (types.has('number')) {
    return [typeof now === 'number' ? now + 1 : 1];
  }
  if (types.has('string')) {
    return [`${typeof now === 'string' ? now : ''} changed`];
  }
  return [];
}

async function changedBy(sample: Sample, setting: Setting, value: SettingValue): Promise<Shown> {
  const host = await mountSample(sample);
  Reflect.set(host, setting.name, value);
  await rendered();
  return shown(host, setting.attr);
}

const missing = (wanted: Iterable<string>, have: ReadonlySet<string>): string[] => [...wanted].filter((name) => !have.has(name)).toSorted();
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
  for (const value of values) {
    after.push(await changedBy(sample, setting, value));
  }
  return { before, after };
}

const holdsData = (setting: Setting): boolean => setting.values.every((one) => !['string', 'number', 'boolean'].includes(one.type));

// The values a page can give a setting that the setting does not list: no data before the data has come, and a word outside the fixed set, which an attribute can hold.
function unlistedValues(setting: Setting): SettingValue[] {
  if (holdsData(setting)) {
    return [undefined, null];
  }
  return setting.values.some((one) => one.value !== undefined) ? ['unlisted'] : [];
}

/** Sets each setting of the sample in turn to each value that it does not list. Gives each setting that fails or writes a broken value. */
async function failuresWithUnlistedValues(sample: Sample, settings: readonly Setting[]): Promise<string[]> {
  const failed: string[] = [];
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  for (const setting of settings) {
    for (const value of unlistedValues(setting)) {
      errors.mockClear();
      const host = await mountSample(sample);
      Reflect.set(host, setting.name, value);
      await rendered();
      const [error] = errors.mock.calls;
      const [broken] = brokenIn(shown(host).text);
      if (error !== undefined || broken !== undefined) {
        failed.push(`${setting.name} as ${value === undefined ? 'undefined' : JSON.stringify(value)}: ${broken ?? format(...(error ?? []))}`);
      }
    }
  }
  errors.mockRestore();
  return failed;
}

/** Everything the samples of an element show: each sample as it is, and the first sample of each component after each change of each setting. */
interface Seen {
  readonly byTag: Map<string, Shown[]>;
  readonly settings: Map<string, SettingResult>;
  readonly failures: Map<string, string[]>;
}

async function see(samples: readonly Sample[]): Promise<Seen> {
  const seen: Seen = { byTag: new Map(), settings: new Map(), failures: new Map() };
  const add = (tag: string, host: HTMLElement): void => void seen.byTag.set(tag, [...(seen.byTag.get(tag) ?? []), shown(host)]);
  const tags = firstOfEachTag(samples).map(({ tag }) => tag ?? '');
  for (const sample of samples) {
    const host = await mountSample(sample);
    add(sample.tag ?? '', host);
    // A sample of several elements side by side shows each of them.
    if (sample.tag === undefined) {
      for (const tag of tags) {
        host.querySelectorAll<HTMLElement>(tag).forEach((one) => add(tag, one));
      }
    }
  }
  for (const sample of firstOfEachTag(samples)) {
    for (const setting of componentOf(sample.tag ?? '').props) {
      seen.settings.set(`${sample.tag ?? ''} ${setting.name}`, await settingResult(sample, setting));
    }
    seen.failures.set(sample.tag ?? '', await failuresWithUnlistedValues(sample, componentOf(sample.tag ?? '').props));
  }
  return seen;
}

function firstOfEachTag(samples: readonly Sample[]): Sample[] {
  return samples.filter((sample, index) => sample.tag !== undefined && samples.findIndex((other) => other.tag === sample.tag) === index);
}

const SHEET_CLASS = /\.(cf-[a-z0-9_-]+)/g;

/** The classes the stylesheets of the folder style, other than those of the host, each once, in order of name. */
export function sheetClasses(folder: string): string[] {
  const sheets = fs.readdirSync(folder).filter((name) => name.endsWith('.css') && !name.endsWith('.host.css'));
  const text = sheets.map((name) => fs.readFileSync(path.join(folder, name), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')).join('\n');
  return [...new Set([...text.matchAll(SHEET_CLASS)].map((found) => found[1] ?? ''))].toSorted();
}

function allShown(seen: Seen): Shown[] {
  return [...[...seen.byTag.values()].flat(), ...[...seen.settings.values()].flatMap((result) => result.after)];
}

const declaredOnly = (names: readonly string[] | undefined, declared: readonly string[]): string[] =>
  (names ?? []).filter((name) => declared.includes(name)).toSorted();

// The parts and the slots that the samples of one component do not show although it declares them, and the parts they show that it does not declare.
// The docs list a part they find in the render even when no @part line declares it, with an empty description, so only a described name is declared.
function checkNames(component: Component, seen: readonly Shown[], exceptions: Exceptions): void {
  const parts = component.parts.filter((one) => one.docs !== '').map((one) => one.name);
  const slots = component.slots.filter((one) => one.docs !== '').map((one) => one.name);
  const shownParts = union(seen.map((one) => one.parts));
  expect({
    partsNotShown: missing(parts, shownParts),
    partsNotDeclared: missing(shownParts, new Set(parts)),
    brokenValues: [...new Set(seen.flatMap((one) => brokenIn(one.text)))],
    eventsNotExplained: component.events.filter((one) => one.docs.trim() === '').map(({ event }) => event),
    slotsNotShown: missing(slots, union(seen.map((one) => one.slots))),
  }).toEqual({
    partsNotShown: declaredOnly(exceptions.parts, parts),
    partsNotDeclared: [],
    brokenValues: [],
    eventsNotExplained: [],
    slotsNotShown: declaredOnly(exceptions.slots, slots),
  });
}

// Every chart has these, also one with no axis or no legend to leave out, and the tooltip shows only while a value is read: checkReading tests them.
const OF_EVERY_CHART: readonly string[] = ['hideTooltip', 'hideLegend', 'hideAxes'];

// The settings with a value that changes nothing in the first sample of the component.
function checkSettings(component: Component, resultOf: (name: string) => SettingResult, exceptions: Exceptions): void {
  const isChart = component.events.some(({ event }) => event === 'cf-point-focus');
  const names = component.props.map((setting) => setting.name).filter((name) => !isChart || !OF_EVERY_CHART.includes(name));
  const changesNothing = names.filter((name) => resultOf(name).after.some((one) => one.text === resultOf(name).before.text));
  expect({ changesNothing: changesNothing.toSorted() }).toEqual({ changesNothing: declaredOnly(exceptions.settings, names) });
}

/**
 * The checks of what an element promises, from its samples. The folder is the folder of the element, which holds its stylesheets. Each exception is
 * something the samples cannot show; the spec file of the element tests it itself.
 */
export function checkContract(folder: string, samples: readonly Sample[], exceptions: Exceptions = {}): void {
  let seen: Seen = { byTag: new Map(), settings: new Map(), failures: new Map() };
  describe('what it promises', () => {
    beforeAll(async () => {
      // No timer of a component runs while it is read: a message that closes after a time would be read before or after it, as the machine is fast or slow.
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
      try {
        seen = await see(samples);
      } finally {
        vi.useRealTimers();
      }
    });
    for (const sample of firstOfEachTag(samples)) {
      const tag = sample.tag ?? '';
      const component = componentOf(tag);
      it(`<${tag}> renders the parts and the slots it declares, and no other part`, () => {
        checkNames(component, seen.byTag.get(tag) ?? [], exceptions);
      });
      it(`<${tag}> says in its comment whether the events from inside it end at it`, async () => {
        const isSaid = component.docsTags.some(({ name }) => name === 'stopsEvents');
        expect(Reflect.get(await mountSample(sample), STOPS_EVENTS) === true).toBe(isSaid);
      });
      if (component.props.length === 0) {
        continue;
      }
      it(`<${tag}> renders each value of each setting differently, and draws with no data or an unknown value`, () => {
        expect(seen.failures.get(tag)).toEqual([]);
        checkSettings(component, (name) => seen.settings.get(`${tag} ${name}`) ?? emptyResult(), exceptions);
      });
    }
    it('has stylesheets whose classes are all used and whose custom properties all exist', () => {
      const classesNotUsed = missing(sheetClasses(folder), union(allShown(seen).map((one) => one.classes)));
      expect({ classesNotUsed, propertiesNotDefined: undefinedProperties(folder) }).toEqual({
        classesNotUsed: [...(exceptions.classes ?? [])].toSorted(),
        propertiesNotDefined: [],
      });
    });
  });
}

const NOTHING: Shown = { parts: new Set(), slots: new Set(), classes: new Set(), text: '' };
const emptyResult = (): SettingResult => ({ before: NOTHING, after: [] });
