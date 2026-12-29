// The form of the brand builder: a tab for each subject, with the settings that most people want first and the others folded under them.
import { countAt, textAt } from '../brand-file.ts';
import type { Brand } from '../brand-file.ts';
import { sourceOf } from '../color-source.ts';
import { COLOR_SOURCES, isList, worksWith } from '../field-types.ts';
import type { ColorSource, Field, FieldList, Section, Tab, TabId } from '../field-types.ts';
import { SECTIONS, TABS } from '../fields.ts';
import { makeColorForm } from './color-form.ts';
import type { Change, Control, View } from './control.ts';
import { heldBy, make, setAll } from './dom.ts';
import { partOf } from './parts.ts';
import type { Drawn } from './parts.ts';

export interface Handlers {
  readonly change: Change;
  /** Takes a whole brand file. */
  readonly replace: (brand: Brand) => void;
  readonly source: (source: ColorSource) => void;
  readonly logo: (file: File) => void;
  /** The visitor chose a tab. */
  readonly tab: (tab: TabId) => void;
}

const SOURCE_LABELS: Readonly<Record<ColorSource, readonly [label: string, hint: string]>> = {
  keys: ['A few brand colors', 'Every other color is made from them.'],
  logo: ['The colors of a logo', 'Your brand colors are read from the picture.'],
  families: ['Every color family by hand', 'You name the eight color families and the color each is made from.'],
  exact: ['Exact colors only', 'Every color is made from the exact colors you give for light and dark mode.'],
};

function sourceControl({ source }: Handlers): Control {
  const options = COLOR_SOURCES.map((value) => ({ value, label: SOURCE_LABELS[value][0] }));
  const element = make('cf-select', { label: 'How the brand file states your colors', options });
  element.addEventListener('change', () => {
    const chosen = COLOR_SOURCES.find((one) => one === heldBy(element).value);
    if (chosen !== undefined) {
      source(chosen);
    }
  });
  return {
    element,
    show: ({ brand }) => {
      const value = sourceOf(brand);
      setAll(element, { value, hint: SOURCE_LABELS[value][1] });
    },
  };
}

/** Harmonies that lead to the same color on both ways around the wheel. */
const ONE_WAY: ReadonlySet<string> = new Set(['', 'monochromatic', 'complementary']);
/** The settings that do something only beside others. */
const NEEDS: Readonly<Record<string, (brand: Brand) => boolean>> = {
  'color.harmony': (brand) => countAt(brand, 'color.seeds.keys') < 2,
  'color.harmonySide': (brand) => !ONE_WAY.has(textAt(brand, 'color.harmony')),
  'color.neutral.hue': (brand) => textAt(brand, 'color.neutral.tint') !== 'none',
  'color.blend': (brand) =>
    sourceOf(brand) !== 'keys' ||
    countAt(brand, 'color.seeds.keys') > 1 ||
    textAt(brand, 'color.harmony') !== '' ||
    textAt(brand, 'color.blend') !== '',
};

/** A part that shows only while it does something. It keeps its place, so the field that a person is in stays. */
function neededPart(part: Field | FieldList, brand: Brand, change: Change): Drawn {
  const { elements, controls } = partOf(part, brand, change);
  const isNeeded = NEEDS[part.path];
  const show = (view: View): void => {
    for (const element of elements) {
      element.hidden = isNeeded?.(view.brand) === false;
    }
  };
  return isNeeded === undefined ? { elements, controls } : { elements, controls: [...controls, { element: make('span'), show }] };
}

function sectionOf({ id, intro, parts }: Section, brand: Brand, handlers: Handlers): Drawn {
  const source = sourceOf(brand);
  const first = id === 'sources' ? [sourceControl(handlers)] : [];
  const drawn = parts.filter((part) => worksWith(part, source)).map((part) => neededPart(part, brand, handlers.change));
  const text = intro === undefined ? [] : [make('p', { className: 'builder__hint' }, intro)];
  return {
    elements: [...text, ...first.map(({ element }) => element), ...drawn.flatMap(({ elements }) => elements)],
    controls: [...first, ...drawn.flatMap(({ controls }) => controls)],
  };
}

/** What decides which controls a section has: the way the colors are given, and the number of items of each list. */
const shapeOf = ({ parts }: Section, brand: Brand): string =>
  [sourceOf(brand), ...parts.filter(isList).map(({ path }) => countAt(brand, path))].join(' ');

/** A section draws its controls anew only when there are others than before, so the field that a person is in stays. */
function sectionControl(section: Section, handlers: Handlers): Control {
  const element = make('div', { className: 'builder__fields' });
  let shape = '';
  let controls: readonly Control[] = [];
  return {
    element,
    show: (view: View) => {
      const next = shapeOf(section, view.brand);
      if (shape !== next) {
        shape = next;
        const drawn = sectionOf(section, view.brand, handlers);
        controls = drawn.controls;
        element.replaceChildren(...drawn.elements);
      }
      for (const control of controls) {
        control.show(view);
      }
    },
  };
}

const headed = (heading: string, body: HTMLElement): HTMLElement =>
  make('section', { className: 'builder__section' }, make('h2', { className: 'cf-heading cf-heading--title-md' }, heading), body);

interface Panel {
  readonly element: HTMLElement;
  readonly controls: readonly Control[];
}

function panelOf({ id, label, intro }: Tab, handlers: Handlers): Panel {
  const sections = SECTIONS.filter(({ tab }) => tab === id).map((section) => ({ ...section, control: sectionControl(section, handlers) }));
  const first = id === 'colors' ? [{ heading: 'Your colors', control: makeColorForm(handlers) }] : [];
  const open = [...first, ...sections.filter(({ folded }) => folded !== true)];
  const folded = sections.filter((section) => section.folded === true);
  // The name of the tab is heading enough for the one section in it.
  const shown = open.map(({ heading, control }) => (open.length === 1 ? control.element : headed(heading, control.element)));
  const items = folded.map(({ heading, control }) => make('cf-accordion-item', { heading }, control.element));
  const more = items.length === 0 ? [] : [make('cf-accordion', { headingLevel: 2 }, ...items)];
  const body = make('div', { className: 'builder__panel' }, make('p', { className: 'builder__intro' }, intro), ...shown, ...more);
  return { element: make('cf-tabs-panel', { label }, body), controls: [...open, ...folded].map(({ control }) => control) };
}

/** The form. */
export function makeForm(handlers: Handlers): Control {
  const panels = TABS.map((tab) => panelOf(tab, handlers));
  const element = make('cf-tabs', { label: 'Brand settings' }, ...panels.map((panel) => panel.element));
  element.addEventListener('cf-tab-change', () => {
    const chosen = TABS[Number(Reflect.get(element, 'selected'))];
    if (chosen !== undefined) {
      handlers.tab(chosen.id);
    }
  });
  return {
    element,
    show: (view: View) => {
      for (const control of panels.flatMap(({ controls }) => controls)) {
        control.show(view);
      }
    },
  };
}
