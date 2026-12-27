// Implements components/tree-view/spec.md, spec version 0.1.0. Renders the css-elements tree view inside its shadow
// root.
import { Component, Element, Prop, State, forceUpdate, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { buildRows, indexNodes, visibleNodes } from './tree-view.helpers';
import type { TreeEntry, TreeNode } from './tree-view.types';
import { textOf } from '../../../shared/language/language';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { nodes: [] as TreeNode[], expanded: [] as string[] };

/**
 * A nested list that expands and collapses to browse a hierarchy, such as the folders and projects of the service
 * organization. It follows the Tree View pattern of the WAI-ARIA Authoring Practices, with single selection.
 *
 * `nodes` is an array of `{ id, label, detail, icon, children }`. `detail` is optional text beside the label, such as "12 files" or "4.2 GB". `expanded` is the array of expanded node ids.
 *
 * @fires cf-select - The user selected a node. `detail.id` is its id and `detail.node` is the node.
 * @fires cf-toggle - The user expanded or collapsed a branch. `detail.id` is its id and `detail.expanded` is the new state.
 * @part tree - The root list.
 * @part item - One node row.
 * @part toggle - The chevron of a branch.
 * @part icon - The icon of a node.
 * @part label - The name of a node.
 * @part detail - The secondary text of a node.
 * @part group - The list of children of a branch.
 */
@Component({
  tag: 'cf-tree-view',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'tree-view.css', 'tree-view.host.css'],
  shadow: true,
})
export class CfTreeView {
  @Element() host!: HTMLElement;

  /** The tree, as nodes with an id, a label, and children. */
  @Prop({ mutable: true }) nodes: TreeNode[] = [...DEFAULTS.nodes];
  /** The ids of the branches that are open. */
  @Prop({ mutable: true }) expanded: string[] = [...DEFAULTS.expanded];
  /** The id of the selected node. */
  @Prop({ mutable: true, reflect: true }) selected = '';
  /** The accessible name of the tree. Without it, the text `hierarchy` of the language of the page: "Hierarchy" in English. */
  @Prop() label?: string;

  /** The user selected a node. `detail.id` is its id and `detail.node` is the node. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<{ id: string; node: TreeNode }>;

  /** The user expanded or collapsed a branch. `detail.id` is its id and `detail.expanded` is the new state. */
  @Event({ eventName: 'cf-toggle', bubbles: true, composed: true, cancelable: false }) cfToggle!: EventEmitter<{ id: string; expanded: boolean }>;

  @State() focusId = '';

  private readonly uid = `cf-tree-view-${++nextId}`;
  private typed = '';
  private typedTimer = 0;
  // The id of the row that takes focus once the next drawing is done.
  private pendingFocus = '';

  componentWillRender(): void {
    applyDefaults<CfTreeView>(this, DEFAULTS);
  }

  componentDidRender(): void {
    if (!this.pendingFocus) {
      return;
    }
    const id = this.pendingFocus;
    this.pendingFocus = '';
    this.host.shadowRoot?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus();
  }

  disconnectedCallback(): void {
    clearTimeout(this.typedTimer);
  }

  private tabStop(): string {
    const ids = visibleNodes(this.nodes, this.expanded).map((n) => n.id);
    if (ids.includes(this.focusId)) {
      return this.focusId;
    }
    if (ids.includes(this.selected)) {
      return this.selected;
    }
    return ids[0] ?? '';
  }

  private isBranch(node: TreeNode): boolean {
    return Boolean(node.children?.length);
  }

  private isOpen(node: TreeNode): boolean {
    return this.isBranch(node) && this.expanded.includes(node.id);
  }

  private setExpanded(node: TreeNode, expanded: boolean): void {
    if (!this.isBranch(node) || this.expanded.includes(node.id) === expanded) {
      return;
    }
    this.expanded = expanded ? [...this.expanded, node.id] : this.expanded.filter((id) => id !== node.id);
    this.cfToggle.emit({ id: node.id, expanded });
  }

  private select(node: TreeNode): void {
    this.selected = node.id;
    this.focusId = node.id;
    this.cfSelect.emit({ id: node.id, node });
  }

  // The row takes focus after the drawing that makes it the tab stop, so the order is explicit.
  private focusNode(id: string): void {
    this.pendingFocus = id;
    this.focusId = id;
    forceUpdate(this.host);
  }

  private typeahead(key: string, visible: TreeNode[], current: TreeNode): void {
    clearTimeout(this.typedTimer);
    this.typed += key.toLowerCase();
    this.typedTimer = window.setTimeout(() => {
      this.typed = '';
    }, 500);
    const start = visible.findIndex((n) => n.id === current.id);
    const order = [...visible.slice(start + 1), ...visible.slice(0, start + 1)];
    const hit = order.find((n) => n.label.toLowerCase().startsWith(this.typed));
    if (hit) {
      this.focusNode(hit.id);
    }
  }

  // Moves focus along the visible list. Returns whether the key was one of the movement keys.
  private moveFocus(key: string, visible: TreeNode[], at: number): boolean {
    const target = { ArrowDown: visible[at + 1], ArrowUp: visible[at - 1], Home: visible[0], End: visible[visible.length - 1] }[key];
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) {
      return false;
    }
    if (target) {
      this.focusNode(target.id);
    }
    return true;
  }

  private handleHorizontal(key: string, node: TreeNode): boolean {
    const open = this.expanded.includes(node.id);
    const first = node.children?.[0];
    if (key === 'ArrowRight') {
      if (this.isBranch(node) && !open) {
        this.setExpanded(node, true);
      } else if (first) {
        this.focusNode(first.id);
      }
      return true;
    }
    if (key !== 'ArrowLeft') {
      return false;
    }
    const parent = indexNodes(this.nodes).get(node.id)?.parent;
    if (this.isBranch(node) && open) {
      this.setExpanded(node, false);
    } else if (parent) {
      this.focusNode(parent.id);
    }
    return true;
  }

  private handleKeydown(event: KeyboardEvent, node: TreeNode): void {
    const visible = visibleNodes(this.nodes, this.expanded);
    const { key } = event;
    if (
      this.moveFocus(
        key,
        visible,
        visible.findIndex((n) => n.id === node.id),
      ) ||
      this.handleHorizontal(key, node)
    ) {
      event.preventDefault();
      return;
    }
    if (key === 'Enter' || key === ' ') {
      this.select(node);
    } else if (key === '*') {
      (indexNodes(this.nodes).get(node.id)?.siblings ?? []).forEach((n) => this.setExpanded(n, true));
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      this.typeahead(key, visible, node);
      return;
    } else {
      return;
    }
    event.preventDefault();
  }

  private renderToggle(node: TreeNode, open: boolean) {
    if (!this.isBranch(node)) {
      return <span class="cf-tree-view__toggle-space"></span>;
    }
    return (
      <span
        part="toggle"
        onClick={(e: MouseEvent) => {
          e.stopPropagation();
          this.focusId = node.id;
          this.setExpanded(node, !open);
        }}
      >
        <Icon name="chevron-right" class={open ? 'cf-tree-view__toggle cf-tree-view__toggle--open' : 'cf-tree-view__toggle'} />
      </span>
    );
  }

  private renderRow({ node, level, i, size, rendered: children }: TreeEntry<VNode>, tabStop: string): VNode {
    const open = this.isOpen(node);
    const id = `${this.uid}-${node.id}`;
    return (
      <li class="cf-tree-view__node" role="none">
        <div
          part="item"
          role="treeitem"
          id={id}
          data-id={node.id}
          class="cf-tree-view__row"
          aria-level={String(level)}
          aria-setsize={String(size)}
          aria-posinset={String(i + 1)}
          aria-expanded={this.isBranch(node) ? String(open) : undefined}
          aria-selected={node.id === this.selected ? 'true' : 'false'}
          aria-owns={open ? `${id}-group` : undefined}
          tabindex={node.id === tabStop ? '0' : '-1'}
          onClick={() => {
            this.focusId = node.id;
            this.select(node);
          }}
          onFocus={() => {
            this.focusId = node.id;
          }}
          onKeyDown={(e: KeyboardEvent) => this.handleKeydown(e, node)}
        >
          {this.renderToggle(node, open)}
          {node.icon ? <Icon name={node.icon} class="cf-tree-view__icon" /> : null}
          <span class="cf-tree-view__text">
            <span part="label" class="cf-tree-view__label" title={node.label}>
              {node.label}
            </span>
            {node.detail ? (
              <span part="detail" class="cf-tree-view__detail">
                {node.detail}
              </span>
            ) : null}
          </span>
        </div>
        {open ? (
          <ul part="group" id={`${id}-group`} class="cf-tree-view__group" role="group">
            {children}
          </ul>
        ) : null}
      </li>
    );
  }

  render() {
    const tabStop = this.tabStop();
    const rows = buildRows<VNode>(this.nodes, this.expanded, (entry) => this.renderRow(entry, tabStop));
    return (
      <ul part="tree" class="cf-tree-view" role="tree" aria-label={this.label ?? textOf(this.host, 'hierarchy')}>
        {rows}
      </ul>
    );
  }
}
