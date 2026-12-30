// Draws a sample of the library in the browser of the library, with the settings that the controls hold now.
import { action } from 'storybook/actions';
import type { SampleAction, SampleValue } from '../../spec-support/sample.ts';
import type { KnownComponent, Settings, ShownSample } from './sample-code.ts';
import { sampleCode } from './sample-code.ts';
import { keepPage } from './sample-links.ts';

/** The controls of a story: the settings of the component, the HTML in it, and the data of the components in that HTML. */
interface Args {
  readonly [setting: string]: SampleValue | undefined;
  readonly innerHTML?: string;
  readonly innerSettings?: Readonly<Record<string, Readonly<Record<string, SampleValue>>>>;
}

/** What the file of a story says of its components. */
interface StoryContext {
  readonly args: Args;
  readonly parameters: {
    readonly confection?: {
      readonly tag?: string;
      readonly actions?: readonly SampleAction[];
      readonly components: Readonly<Record<string, KnownComponent>>;
      readonly events: readonly string[];
    };
  };
}

const NOTHING_KNOWN: KnownComponent = { attributes: {}, defaults: {} };

function readSample({ args, parameters }: StoryContext): ShownSample {
  const { innerHTML = '', innerSettings = {}, ...settings } = args;
  return { tag: parameters.confection?.tag, settings, html: innerHTML, inner: innerSettings, actions: parameters.confection?.actions };
}

// A control that was never touched holds nothing, and then the component keeps its default.
function set(element: Element, settings: Settings): void {
  Object.assign(element, Object.fromEntries(Object.entries(settings).filter(([, value]) => value !== undefined)));
}

// Something in a sample that opens and closes, such as a dialog.
type Opening = Element & Partial<Readonly<Record<SampleAction['does'], () => Promise<void>>>>;

// The parts are found when a person uses them, because the HTML can be changed.
function connect(sample: Element, { from, on, does, to }: SampleAction): void {
  sample.addEventListener(on, (event) => {
    if (!event.composedPath().some((one) => one instanceof Element && one.id === from)) {
      return;
    }
    if (on === 'submit') {
      event.preventDefault();
    }
    const target = sample.querySelector<Opening>(`#${CSS.escape(to)}`);
    void target?.[does]?.();
  });
}

// The components in a sample that stand in no other one. The events of a sample end at them (src/shared/event-delivery.ts).
function outermost(sample: Element): readonly Element[] {
  const tags = [sample, ...sample.querySelectorAll('*')].filter(({ localName }) => localName.includes('-'));
  return tags.filter((one) => !tags.some((other) => other !== one && other.contains(one)));
}

/** The element of a story. */
export function showSample(args: Args, context: StoryContext): Element {
  const { tag, settings, html, inner, actions = [] } = readSample({ ...context, args });
  const element = document.createElement(tag ?? 'div');
  element.innerHTML = html;
  for (const [name, values] of Object.entries(inner)) {
    element.querySelectorAll(`[data-inner="${CSS.escape(name)}"]`).forEach((one) => set(one, values));
  }
  if (tag !== undefined) {
    set(element, settings);
  }
  for (const event of context.parameters.confection?.events ?? []) {
    outermost(element).forEach((one) => one.addEventListener(event, action(event)));
  }
  actions.forEach((one) => connect(element, one));
  keepPage(element);
  return element;
}

/** The code of a story, for the part of a page that shows it. A page with no sample of a component shows the code that Storybook found. */
export function codeOf(found: string, context: StoryContext): string {
  const { confection } = context.parameters;
  if (confection === undefined) {
    return found;
  }
  return sampleCode(readSample(context), confection.components[confection.tag ?? ''] ?? NOTHING_KNOWN);
}
