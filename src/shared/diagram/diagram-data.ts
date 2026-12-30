// The one format of every diagram: the nodes, and the links between them. A node that holds nodes is a group.
import type { IconName } from '../icon/icon-paths.ts';
import type { StatusTone } from '../setting-types.ts';

/** One thing in a diagram, or a group of things. */
export interface DiagramNode {
  /** The name by which a link finds the node. A node without a link needs none. */
  id?: string;
  /** What the node is called. */
  label: string;
  /** A second line, such as the product or the owner. */
  detail?: string;
  /** The nodes in this node, which makes it a group with a frame. */
  nodes?: DiagramNode[];
  /** The border of a group. */
  border?: 'solid' | 'dashed';
  /** The color: 0 for neutral, or 1 to 8 for a chart color of the brand. */
  color?: number;
  /** The shape of a node. */
  shape?: 'box' | 'pill' | 'diamond' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note';
  /** The icon before the text. */
  icon?: IconName;
  /** The address of a logo or a picture, in place of the icon. */
  src?: string;
  /** How much the node stands out. */
  emphasis?: 'none' | 'strong' | 'quiet';
  /** The meaning of the status. It shows with `statusText`. */
  status?: StatusTone;
  /** The status in a word or two. */
  statusText?: string;
  /** A small label on the top edge, such as "New". */
  badge?: string;
  /** Marks a thing that is no longer in use. */
  retired?: boolean;
  /** The row and the column of the node, from 1, where the diagram is not to place it itself. */
  row?: number;
  column?: number;
}

/** A line from one node to another. In a sequence diagram it is a message. */
export interface DiagramLink {
  /** The id of the node where the link starts. */
  from: string;
  /** The id of the node where the link ends. */
  to: string;
  /** The text on the line. */
  label?: string;
  /** The number of a step, in a circle on the line. */
  step?: number;
  /** The line. In a sequence diagram a dashed one is a reply. */
  line?: 'solid' | 'dashed' | 'dotted';
  /** Which ends have an arrowhead. */
  arrows?: 'end' | 'start' | 'both' | 'none';
  /** Whether the path carries anything: open, closed on purpose, or broken. */
  state?: 'open' | 'closed' | 'broken';
  /** The color: 0 for neutral, or 1 to 8 for a chart color of the brand. */
  color?: number;
  /** The side where the link leaves, and the one where it arrives. Without them the diagram picks the sides. */
  fromSide?: 'auto' | 'top' | 'end' | 'bottom' | 'start';
  toSide?: 'auto' | 'top' | 'end' | 'bottom' | 'start';
}

/** What a diagram shows. The nodes and the links are in the order in which they are read. */
export interface DiagramData {
  nodes: DiagramNode[];
  links?: DiagramLink[];
}

/** Every list of nodes in the diagram: first the outer one, and each list before those that lie in it. */
export function listsIn(nodes: DiagramNode[]): DiagramNode[][] {
  const lists = [nodes];
  for (const list of lists) {
    lists.push(...list.flatMap((node) => (node.nodes ? [node.nodes] : [])));
  }
  return lists;
}

/** The ids of a node and of everything in it. */
export const idsIn = (node: DiagramNode): string[] => listsIn([node]).flatMap((list) => list.flatMap(({ id }) => (id ? [id] : [])));

/** The data that a page gave, with an empty list for what is missing, such as while the page still loads it. */
export const wholeOf = (data: DiagramData | undefined): Required<DiagramData> => ({ nodes: data?.nodes ?? [], links: data?.links ?? [] });

/** The links that have a node at both ends. */
export function linksOf({ nodes, links = [] }: DiagramData): DiagramLink[] {
  const ids = new Set(nodes.flatMap(idsIn));
  return links.filter(({ from, to }) => ids.has(from) && ids.has(to));
}
