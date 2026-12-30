// Finds the mistakes in the data of a diagram, each as a sentence that says where it is and what to do.
import { listsIn, wholeOf } from './diagram-data';
import type { DiagramData, DiagramLink, DiagramNode } from './diagram-data';

type Choices = readonly string[] | true;

/** The fields of a node and of a link, with the words that a field allows. */
const NODE = {
  id: true,
  label: true,
  detail: true,
  nodes: true,
  border: ['solid', 'dashed'],
  color: true,
  shape: ['box', 'pill', 'diamond', 'cylinder', 'tube', 'document', 'stack', 'note'],
  icon: true,
  src: true,
  emphasis: ['none', 'strong', 'quiet'],
  status: true,
  statusText: true,
  badge: true,
  retired: true,
  row: true,
  column: true,
} as const satisfies Record<keyof DiagramNode, Choices>;
const SIDES = ['auto', 'top', 'end', 'bottom', 'start'];
const LINK = {
  from: true,
  to: true,
  label: true,
  step: true,
  line: ['solid', 'dashed', 'dotted'],
  arrows: ['end', 'start', 'both', 'none'],
  state: ['open', 'closed', 'broken'],
  color: true,
  fromSide: SIDES,
  toSide: SIDES,
} as const satisfies Record<keyof DiagramLink, Choices>;

const quoted = (words: readonly string[]): string => words.map((word) => `"${word}"`).join(', ');

/** The fields that the format does not have, and the values that a field does not allow. */
function wrongFields(name: string, item: DiagramNode | DiagramLink, fields: Readonly<Record<string, Choices>>): string[] {
  return Object.entries(item).flatMap(([field, value]) => {
    const allowed = Object.hasOwn(fields, field) ? fields[field] : undefined;
    if (!allowed) {
      return [`${name} has the field "${field}", which does not exist. The fields are ${quoted(Object.keys(fields))}.`];
    }
    return allowed === true || value === undefined || allowed.includes(String(value))
      ? []
      : [`${name} has "${field}": "${value}". It can be ${quoted(allowed)}.`];
  });
}

const nameOf = ({ id, label }: DiagramNode): string => `The node "${label || (id ?? '')}"`;

const wrongNode = (node: DiagramNode): string[] => [
  ...(node.label ? [] : [`${nameOf(node)} has no label.`]),
  ...wrongFields(nameOf(node), node, NODE),
];

function wrongLink(link: DiagramLink, ids: readonly string[]): string[] {
  const name = `The link from "${link.from}" to "${link.to}"`;
  const missing = [...new Set([link.from, link.to])].filter((end) => !ids.includes(end));
  return [
    ...missing.map((end) => `${name} needs a node with the id "${end}". The ids are ${quoted(ids) || 'missing'}.`),
    ...wrongFields(name, link, LINK),
  ];
}

/** A sequence diagram has no groups, so there a node that holds nodes is a mistake too. */
export const groupMistakes = (nodes: readonly DiagramNode[]): string[] =>
  nodes.filter((node) => node.nodes).map((node) => `${nameOf(node)} holds nodes. A sequence diagram has no groups.`);

/** Every mistake in the data. */
export function mistakesIn({ nodes, links }: Required<DiagramData>): string[] {
  const all = listsIn(nodes).flat();
  const ids = all.flatMap(({ id }) => (id ? [id] : []));
  const repeated = new Set(ids.filter((id, index) => ids.indexOf(id) !== index));
  return [
    ...all.flatMap(wrongNode),
    ...[...repeated].map((id) => `More than one node has the id "${id}".`),
    ...links.flatMap((link) => wrongLink(link, ids)),
  ];
}

const checked = new WeakSet<DiagramData>();

/** Writes the mistakes in the data to the console, once for each data. */
export function reportMistakes(host: HTMLElement, data: DiagramData | undefined, more: readonly string[] = []): void {
  if (!data || checked.has(data)) {
    return;
  }
  checked.add(data);
  for (const mistake of [...mistakesIn(wholeOf(data)), ...more]) {
    console.error(`${host.localName}: ${mistake}`, host);
  }
}
