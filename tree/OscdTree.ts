import { Tree } from './internal/Tree.js';
export type {
  TreeChildrenState,
  TreeNode,
  TreeNodeEventDetail,
  TreeRenderContext,
  TreeSelectionChangeEventDetail,
  TreeSelectionMode,
  TreeTogglePosition,
} from './internal/Tree.js';

declare global {
  interface HTMLElementTagNameMap {
    'oscd-tree': OscdTree;
  }
}

/**
 * Displays hierarchical data as an accessible, keyboard-navigable tree.
 *
 * `oscd-tree` is data-driven: callers provide nested node data through `data`,
 * and the tree manages expansion, selection, active-row navigation, row
 * indentation, and ARIA attributes. Row content stays flexible through the
 * `renderItem` callback.
 *
 * The tree owns the row frame. This includes indentation, expand/collapse
 * affordances, selection affordances, keyboard handling, focus handling, and
 * accessibility attributes. `renderItem` only supplies the content rendered
 * inside each row frame.
 *
 * `selectionMode` controls selection behavior:
 *
 * - `'none'` disables selection.
 * - `'single'` highlights one selected row.
 * - `'multiple'` shows checkboxes for multiple selection.
 * - `'multiple-highlight'` uses extended selection without checkboxes. Plain
 *   click selects one row, Ctrl/Cmd-click toggles an individual row, and
 *   Shift-click selects a contiguous range of visible rows. In this mode a
 *   branch row click selects the branch; use its chevron or arrow keys to
 *   expand/collapse it.
 *
 * ## Keyboard navigation
 *
 * Focus and selection are independent in every mode: navigating changes
 * `activeId`, not `selectedIds`. Up/Down and Home/End operate on visible,
 * enabled rows; nonselectable rows can still receive focus.
 *
 * | Key | Behavior |
 * | --- | --- |
 * | ArrowDown / ArrowUp | Focus the next / previous visible, enabled row. |
 * | Home / End | Focus the first / last visible, enabled row. |
 * | ArrowRight | Expand the focused branch; if already expanded, focus its first enabled child when available. |
 * | ArrowLeft | Collapse the focused branch; otherwise focus its parent when present. |
 * | Enter / Space | Select the focused row according to `selectionMode` (see below). |
 *
 * Enter and Space do nothing in `'none'`, select one row in `'single'`,
 * and toggle the row in `'multiple'` and `'multiple-highlight'`. Disabled
 * or nonselectable rows cannot be selected. These keys can select branches
 * as well as leaves; Enter selects rather than activating a separate action.
 *
 * Tab and Shift+Tab follow normal browser focus order and are not trapped.
 * The tree host is focusable, as is the active row. When focus enters the host
 * with an `activeId`, it moves to that row on the next component update.
 * Without an active row, ArrowDown / ArrowUp enter at the first / last
 * enabled row; Home / End also establish an active row. ArrowLeft,
 * ArrowRight, and Space apply once a row has focus.
 *
 * ArrowUp at the first row and ArrowDown at the last row leave focus in
 * place and emit `navigation-boundary`, with `detail.direction` equal to
 * `'first'` or `'last'`. Consumers can handle this event directly on the
 * tree to move focus between adjacent trees; there is no automatic wrapping.
 *
 * ### Additional highlighted multi-select shortcuts
 *
 * In `'multiple-highlight'`, Shift+Space replaces selection with the visible,
 * inclusive range from the most recently selected anchor to the focused row.
 * Disabled and nonselectable rows are excluded. If the anchor is no longer
 * visible or selectable, only the focused row is selected and becomes the
 * anchor. Ctrl+A or Cmd+A selects all selectable, enabled nodes in the tree
 * data, including collapsed but loaded descendants.
 *
 * ## Row presentation
 *
 * The expand/collapse toggle is customizable: `collapseIcon` and `expandIcon`
 * override the icon names (defaults `chevron_right` / `expand_more`), and
 * `togglePosition` places the toggle either `'leading'` (default) or
 * `'trailing'`, in which case toggles line up on the row's trailing edge
 * regardless of nesting depth. Keyboard expansion is unaffected by the toggle
 * position.
 *
 * Leaf rows have no toggle. `renderLeafAccessory` can render an interactive
 * accessory (such as a pin/unpin button) into a leaf row's toggle column so it
 * aligns with the chevrons of expandable rows. The tree isolates pointer and
 * `Enter`/`Space` interaction on the accessory so activating it does not select
 * the row; a returned focusable element adds one tab stop per row.
 *
 * A leading icon (the `start` slot of `oscd-tree-item`) occupies exactly one
 * indent step, so when only some rows have icons (e.g. iconed parents with
 * icon-less children) the children's text aligns automatically under the
 * parent's text at any depth. The single `--oscd-tree-indent-step` property
 * (default `24px`) drives both indentation and the leading icon column; set it
 * large enough to hold your icon (e.g. `40px`) when using leading icons. See
 * {@link OscdTreeItem} for details.
 *
 * Row ripple and focus styling uses the embedded `--md-ripple-*` and
 * `--md-focus-ring-*` tokens directly.
 *
 * Every node may provide a stable `id`. If no ID is supplied, the tree uses
 * `getNodeId` when provided, then falls back to an index-path ID such as
 * `0/1/2`. Index-path IDs are convenient for static demos but are not stable
 * when nodes are inserted, removed, sorted, filtered, or lazily loaded, and
 * should not be persisted.
 *
 * `selectedIds` and `expandedIds` are controlled state. They can be persisted
 * by the caller, but persisted IDs must be scoped to the data set/context that
 * produced them. Reset or re-key those arrays when `data` changes to a
 * different logical tree, otherwise unrelated nodes with matching IDs may
 * appear selected or expanded.
 *
 * `children` has three meanings:
 *
 * - `children === undefined`: children are unknown or not loaded yet.
 * - `children === []`: children are known and the node is a leaf.
 * - `children.length > 0`: children are known and the node is a branch.
 *
 * Expansion of nodes with unknown children can be intercepted with the
 * cancelable `node-expand` event.
 *
 * @example
 * ```ts
 * type Node = TreeNode & {
 *   label: string;
 *   children?: Node[];
 * };
 *
 * const data: Node[] = [
 *   {
 *     id: 'ied:PUB_A',
 *     label: 'PUB_A',
 *     children: [{ id: 'ln:TCTR1', label: 'TCTR1', children: [] }],
 *   },
 * ];
 *
 * html`
 *   <oscd-tree
 *     .data=${data}
 *     .expandedIds=${['ied:PUB_A']}
 *     .renderItem=${({ node }) => html`
 *       <oscd-tree-item>
 *         <span slot="headline">${node.label}</span>
 *       </oscd-tree-item>
 *     `}
 *   ></oscd-tree>
 * `;
 * ```
 *
 * @fires selected-ids-changed - Fired when user interaction changes selected IDs.
 * @fires expanded-ids-changed - Fired when expansion state changes.
 * @fires node-click - Fired when a row is clicked.
 * @fires node-expand - Cancelable event fired before a row expands.
 * @fires node-collapse - Fired after a row collapses.
 * @fires node-toggle - Fired after a row expansion state toggles.
 * @fires navigation-boundary - Fired when ArrowUp/ArrowDown reaches the first/last row; detail.direction is 'first'/'last'.
 *
 * @tagname oscd-tree
 */
export class OscdTree extends Tree {}
