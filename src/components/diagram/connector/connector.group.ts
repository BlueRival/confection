// The connectors that lie in the same parent, which are the connectors of one diagram. Each goes around the ends of the others, keeps clear of another one
// between the same two elements, and is drawn again when any of the ends moves.
import { watchFonts } from '../../../shared/font-watch';
import { watchMoves } from '../../../shared/move-watch';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { edgesIn } from './connector.helpers';
import { spotsOf } from './connector.labels';
import type { Spot, Tag } from './connector.labels';
import { layoutOf } from './connector.layout';
import type { Job } from './connector.layout';
import { levelPath, lifelineOf } from './connector.level';
import type { Level } from './connector.level';
import type { Edges, Point, Side } from './connector.route';

export interface Link {
  readonly host: HTMLElement;
  readonly ends: () => readonly [Element | null, Element | null];
  readonly sides: () => readonly [readonly Side[], readonly Side[]];
  /** The height that a sequence diagram gives the connector, and where its line to itself goes. */
  readonly level: () => (Level & { readonly side: 1 | -1 }) | undefined;
  /** How the line looks. */
  readonly look: () => string;
  /** The width of the label with its step, and whether it lies beside the line. */
  readonly tag: () => Omit<Tag, 'path'>;
  /** Draws the path, with its label at the spot. */
  readonly draw: (path: readonly Point[], spot: Spot) => void;
}

const groups = new WeakMap<Node, LinkGroup>();

const holdsIds = (root: Node): root is Document | ShadowRoot => 'getElementById' in root;
const byId = (root: Node, id: string): Element | null => (id !== '' && holdsIds(root) ? root.getElementById(id) : null);

/** The element with this id beside the connector, or in the page. */
export const endOf = (host: HTMLElement, id: string): Element | null => byId(host.getRootNode(), id) ?? byId(document, id);

const jobOf = (link: Link): Job<Element | null> => {
  const [[from, to], [fromSides, toSides]] = [link.ends(), link.sides()];
  return { from, to, fromSides, toSides, look: link.look() };
};

/** The paths in a sequence diagram, which gives its connectors a level each. One without a level gets no path. */
function levelPaths(links: readonly Link[], boxes: ReadonlyMap<Element | null, Edges>, height: number): Point[][] | undefined {
  const levels = links.map((link) => link.level());
  if (levels.every((level) => level === undefined)) {
    return undefined;
  }
  return links.map((link, index) => {
    const [from, to] = link.ends().map((end) => boxes.get(end));
    const level = levels[index];
    return level && from && to ? levelPath(level, from, to, { height, side: level.side }) : [];
  });
}

export class LinkGroup {
  private readonly parent: Element;
  private readonly links = new Set<Link>();
  private readonly watched = new Map<Element, () => void>();
  private frame = 0;
  // A label has another width in the font of the page than in the font that stands in for it until it comes.
  private stopFonts: (() => void) | undefined;
  private readonly redraw = (): void => {
    if (!this.frame) {
      this.frame = requestAnimationFrame(() => {
        this.frame = 0;
        this.drawAll();
      });
    }
  };
  private readonly size = resizeObserver(this.redraw);
  // An end can come later than its connector, or get its id later. A canvas tells a connector its sides or its level in its style.
  private readonly content = mutationObserver(this.redraw);

  private constructor(parent: Element) {
    this.parent = parent;
  }

  /** The group of a connector, made with its first one. */
  static of(host: HTMLElement): LinkGroup | undefined {
    const parent = host.parentElement;
    if (!parent) {
      return undefined;
    }
    const group = groups.get(parent) ?? new LinkGroup(parent);
    groups.set(parent, group);
    return group;
  }

  join(link: Link): void {
    if (this.links.size === 0) {
      this.stopFonts = watchFonts(this.redraw);
      this.size.observe(this.parent);
      this.content.observe(this.parent, { childList: true, subtree: true, attributes: true, attributeFilter: ['id', 'style'] });
    }
    this.links.add(link);
    this.redraw();
  }

  leave(link: Link): void {
    this.links.delete(link);
    if (this.links.size === 0) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.stopFonts?.();
      this.size.disconnect();
      this.content.disconnect();
    }
    this.watchEnds();
    this.redrawOthers();
  }

  /** Every element that a connector of the group joins. */
  private ends(): Element[] {
    return [...new Set([...this.links].flatMap((link) => link.ends()).filter((end) => end !== null))];
  }

  /** Draws the connectors again in the next frame. */
  changed(): void {
    this.redraw();
  }

  private redrawOthers(): void {
    if (this.links.size > 0) {
      this.redraw();
    }
  }

  private drawAll(): void {
    this.watchEnds();
    const links = [...this.links];
    const [area] = links.map(({ host }) => host);
    if (!area) {
      return;
    }
    const boxes = new Map<Element | null, Edges>(this.ends().map((end) => [end, edgesIn(area, end)]));
    const size = { width: area.offsetWidth, height: area.offsetHeight };
    const levels = levelPaths(links, boxes, size.height);
    const paths = levels ?? layoutOf(links.map(jobOf), boxes, size);
    const tags = links.map((link, index) => ({ path: paths[index] ?? [], ...link.tag() }));
    const spots = spotsOf(tags, levels ? [...boxes.values()].map(lifelineOf) : [...boxes.values()]);
    links.forEach((link, index) => {
      const [path, spot] = [paths[index], spots[index]];
      if (path && spot) {
        link.draw(path, spot);
      }
    });
  }

  private watchEnds(): void {
    const ends = new Set(this.ends());
    for (const [end, stop] of this.watched) {
      if (!ends.has(end)) {
        stop();
        this.watched.delete(end);
      }
    }
    for (const end of ends) {
      if (!this.watched.has(end)) {
        this.watched.set(end, watchMoves(end, this.redraw));
      }
    }
  }
}
