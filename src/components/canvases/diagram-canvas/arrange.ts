// Reads what lies in a canvas and gives everything its place. A place is a custom property on the element, which the stylesheets of the canvas and of the group
// read, so a page can still place one thing itself with the property grid-area.
import { itemText } from '../../../shared/slots';
import { placesInLanes, placesOf } from './place';
import type { Place, Way } from './place';

export interface Arrangement {
  readonly direction: 'across' | 'down';
  readonly align: 'center' | 'start';
  readonly lanes: boolean;
}

interface Joint {
  readonly connector: HTMLElement;
  readonly way: Way;
}

const [PLACE, SIDES] = ['--cf-place', '--cf-connector-sides'];
const LABEL = '--cf-label-length';
const ORIGIN: Place = { rank: 0, first: 0, last: 0 };

const isNamed = (element: Element, name: string): boolean => element.localName.endsWith(`-${name}`);
const inside = (container: Element, wanted: (element: Element) => boolean): HTMLElement[] =>
  [...container.children].filter((one): one is HTMLElement => one instanceof HTMLElement && wanted(one));
const isConnector = (element: Element): boolean => isNamed(element, 'connector');
const thingsIn = (container: Element): HTMLElement[] => inside(container, (one) => !isConnector(one));
const connectorsIn = (canvas: Element): HTMLElement[] => inside(canvas, isConnector);

const groupsIn = (canvas: Element): HTMLElement[] =>
  [...canvas.querySelectorAll('*')].filter((one): one is HTMLElement => one instanceof HTMLElement && isNamed(one, 'diagram-group'));

/** The connectors between these things. An end that lies in a thing, such as a node in a group, counts as that thing. */
function jointsOf(things: readonly Element[], connectors: readonly HTMLElement[]): Joint[] {
  const numbers = new Map(things.flatMap((thing, index) => [thing, ...thing.querySelectorAll('[id]')].map((one) => [one.id, index] as const)));
  const numberOf = (connector: Element, end: string): number => numbers.get(itemText(connector, end)) ?? -1;
  return connectors
    .map((connector) => ({ connector, way: [numberOf(connector, 'from'), numberOf(connector, 'to')] as const }))
    .filter(({ way: [from, to] }) => from >= 0 && to >= 0 && from !== to);
}

const setPlace = (thing: HTMLElement, { rank, first, last }: Place, direction: Arrangement['direction']): void => {
  const area = direction === 'across' ? [first + 1, rank + 1, last + 2, 'auto'] : [rank + 1, first + 1, 'auto', last + 2];
  thing.style.setProperty(PLACE, area.join(' / '));
};

/** A connector that leads on goes from the end of one thing to the start of the next. Where the next one lies beside the main path, it leaves by the side that suits it. */
const setSides = ({ connector, way: [from, to] }: Joint, places: readonly Place[], direction: Arrangement['direction']): void => {
  const [one, two] = [places[from] ?? ORIGIN, places[to] ?? ORIGIN];
  if (two.rank <= one.rank) {
    return;
  }
  const isBeside = one.first === one.last && one.first !== two.first;
  const [leave, arrive] = direction === 'across' ? ['end', 'start'] : ['bottom', 'top'];
  connector.style.setProperty(SIDES, `${isBeside ? 'auto' : leave} ${arrive}`);
};

/** Tells a container how many letters the longest label between its things has. The space between them leaves room for it. */
const setLabelLength = (container: HTMLElement, joints: readonly Joint[]): void => {
  const lengths = joints.map(({ connector }) => itemText(connector, 'label').length + (connector.hasAttribute('step') ? 4 : 0));
  container.style.setProperty(LABEL, String(Math.max(0, ...lengths)));
};

/** The lanes lie below each other and share their columns, so a step is in the same column in every lane. */
function arrangeLanes(canvas: HTMLElement, connectors: readonly HTMLElement[]): number {
  const lanes = thingsIn(canvas);
  lanes.forEach((lane) => lane.style.removeProperty(PLACE));
  const steps = lanes.flatMap((lane, number) => thingsIn(lane).map((thing) => ({ thing, number })));
  const joints = jointsOf(
    steps.map(({ thing }) => thing),
    connectors,
  );
  const places = placesInLanes(
    steps.map(({ number }) => number),
    joints.map(({ way }) => way),
  );
  setLabelLength(canvas, joints);
  steps.forEach(({ thing }, index) => setPlace(thing, places[index] ?? ORIGIN, 'across'));
  // Only a connector in one lane is a straight step on. One to another lane picks its sides.
  joints.filter(({ way: [from, to] }) => steps[from]?.number === steps[to]?.number).forEach((joint) => setSides(joint, places, 'across'));
  return Math.max(0, ...places.map(({ rank }) => rank)) + 1;
}

/** Gives everything in the canvas its place. Gives the number of columns that the lanes share, or 0 without lanes. */
export function arrange(canvas: HTMLElement, { direction, align, lanes }: Arrangement): number {
  const connectors = connectorsIn(canvas);
  connectors.forEach((connector) => connector.style.removeProperty(SIDES));
  if (lanes) {
    return arrangeLanes(canvas, connectors);
  }
  for (const container of [canvas, ...groupsIn(canvas)]) {
    const things = thingsIn(container);
    const joints = jointsOf(things, connectors);
    const places = placesOf(
      things.length,
      joints.map(({ way }) => way),
      align,
    );
    setLabelLength(container, joints);
    things.forEach((thing, index) => setPlace(thing, places[index] ?? ORIGIN, direction));
    joints.forEach((joint) => setSides(joint, places, direction));
  }
  return 0;
}
