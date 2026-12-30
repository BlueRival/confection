// Gives everything in a canvas its place, from the data alone. A place is a custom property that the stylesheets of the canvas and of the group read.
import { idsIn, linksOf, listsIn } from '../../../shared/diagram/diagram-data';
import type { DiagramData, DiagramLink, DiagramNode } from '../../../shared/diagram/diagram-data';
import { placesInLanes, placesOf } from './place';
import type { Place, Way } from './place';

export interface Arrangement {
  readonly direction: 'across' | 'down';
  readonly align: 'center' | 'start';
  readonly lanes: boolean;
}

/** The styles of a diagram: of each node, of each link, and of each list of nodes. `columns` is how many the lanes share, or 0 without lanes. */
export interface Arranged {
  readonly nodes: ReadonlyMap<DiagramNode, Record<string, string>>;
  readonly links: ReadonlyMap<DiagramLink, Record<string, string>>;
  readonly lists: ReadonlyMap<readonly DiagramNode[], Record<string, string>>;
  readonly columns: number;
}

interface Joint {
  readonly link: DiagramLink;
  readonly way: Way;
}

const [PLACE, SIDES, LABEL] = ['--cf-place', '--cf-connector-sides', '--cf-label-length'];
const ORIGIN: Place = { rank: 0, first: 0, last: 0 };
/** How many letters a step number takes in front of a label. */
const STEP = 4;

/** The links between these nodes. An end that lies in a node, such as a node in a group, counts as that node. */
function jointsOf(things: readonly DiagramNode[], links: readonly DiagramLink[]): Joint[] {
  const numbers = new Map(things.flatMap((thing, index) => idsIn(thing).map((id) => [id, index] as const)));
  const numberOf = (id: string): number => numbers.get(id) ?? -1;
  return links
    .map((link) => ({ link, way: [numberOf(link.from), numberOf(link.to)] as const }))
    .filter(({ way: [from, to] }) => from >= 0 && to >= 0 && from !== to);
}

/** A row or a column in the data is where the page wants the node. */
function areaOf({ row, column }: DiagramNode, { rank, first, last }: Place, direction: Arrangement['direction']): Record<string, string> {
  if (row !== undefined || column !== undefined) {
    return { [PLACE]: `${row ?? 'auto'} / ${column ?? 'auto'}` };
  }
  const area = direction === 'across' ? [first + 1, rank + 1, last + 2, 'auto'] : [rank + 1, first + 1, 'auto', last + 2];
  return { [PLACE]: area.join(' / ') };
}

/** A link that leads on goes from the end of one node to the start of the next. Where the next one lies beside the main path, it leaves by the side that suits it. */
function sidesOf({ way: [from, to] }: Joint, places: readonly Place[], direction: Arrangement['direction']): Record<string, string> {
  const [one, two] = [places[from] ?? ORIGIN, places[to] ?? ORIGIN];
  if (two.rank <= one.rank) {
    return {};
  }
  const isBeside = one.first === one.last && one.first !== two.first;
  const [leave, arrive] = direction === 'across' ? ['end', 'start'] : ['bottom', 'top'];
  return { [SIDES]: `${isBeside ? 'auto' : leave} ${arrive}` };
}

/** Tells a list how many letters the longest label between its nodes has. The space between them leaves room for it. */
const labelLength = (joints: readonly Joint[]): Record<string, string> => ({
  [LABEL]: String(Math.max(0, ...joints.map(({ link: { label = '', step } }) => label.length + (step === undefined ? 0 : STEP)))),
});

/** The lanes lie below each other and share their columns, so a step is in the same column in every lane. */
function arrangeLanes(lanes: DiagramNode[], links: readonly DiagramLink[]): Arranged {
  const steps = lanes.flatMap(({ nodes = [] }, lane) => nodes.map((node) => ({ node, lane })));
  const joints = jointsOf(
    steps.map(({ node }) => node),
    links,
  );
  const places = placesInLanes(
    steps.map(({ lane }) => lane),
    joints.map(({ way }) => way),
  );
  // Only a link in one lane is a straight step on. One to another lane picks its sides.
  const straight = joints.filter(({ way: [from, to] }) => steps[from]?.lane === steps[to]?.lane);
  return {
    nodes: new Map(steps.map(({ node }, index) => [node, areaOf(node, places[index] ?? ORIGIN, 'across')])),
    links: new Map(straight.map((joint) => [joint.link, sidesOf(joint, places, 'across')])),
    lists: new Map([[lanes, labelLength(joints)]]),
    columns: Math.max(0, ...places.map(({ rank }) => rank)) + 1,
  };
}

/** Gives everything in the diagram its place. */
export function arrange(data: DiagramData, { direction, align, lanes }: Arrangement): Arranged {
  const links = linksOf(data);
  if (lanes) {
    return arrangeLanes(data.nodes, links);
  }
  const lists = listsIn(data.nodes).map((list) => {
    const joints = jointsOf(list, links);
    const places = placesOf(
      list.length,
      joints.map(({ way }) => way),
      align,
    );
    return { list, joints, places };
  });
  return {
    nodes: new Map(lists.flatMap(({ list, places }) => list.map((node, index) => [node, areaOf(node, places[index] ?? ORIGIN, direction)] as const))),
    links: new Map(lists.flatMap(({ joints, places }) => joints.map((joint) => [joint.link, sidesOf(joint, places, direction)] as const))),
    lists: new Map(lists.map(({ list, joints }) => [list, labelLength(joints)])),
    columns: 0,
  };
}
