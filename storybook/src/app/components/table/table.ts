import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import { TableHeaderCell, type TableHeaderSort } from '../table-header-cell/table-header-cell';
import { TableCellCheckbox } from '../table-cell-checkbox/table-cell-checkbox';
import { TableCellText } from '../table-cell-text/table-cell-text';
import { TableCellStatus } from '../table-cell-status/table-cell-status';
import { TableCellToggle } from '../table-cell-toggle/table-cell-toggle';
import { Tag, type TagStatus } from '../tag/tag';

/** One data row for the example table. */
export interface TableRow {
  id: string;
  /** Assigned-agent name + avatar initials. */
  name: string;
  initials: string;
  /** Free-text address (truncates in its column). */
  address: string;
  /** Status label + tag colour. */
  status: { label: string; color: TagStatus };
  /** On/off toggle in the "Active" column. */
  active: boolean;
}

type SortKey = 'name' | 'address' | 'status';

/**
 * Table — a simple data table assembled entirely from the design-system's
 * per-content-type cells. Mirrors the Figma example (node 8588:76876) with
 * five columns, one per cell type we have:
 *
 *  | column         | header             | cell component        |
 *  |----------------|--------------------|-----------------------|
 *  | (select)       | `checkbox` type    | `TableCellCheckbox`             |
 *  | Assigned Agent | sortable header    | `TableCellText` (showAvatar)    |
 *  | Address        | sortable header    | `TableCellText`                 |
 *  | Status         | sortable header    | `TableCellStatus`     |
 *  | Active         | header             | `TableCellToggle`     |
 *
 * It is **row-based in the DOM** (a flex row per record) rather than following
 * Figma's column grouping — so sticky header, row hover and horizontal scroll
 * all behave naturally. Vertical column dividers are a `border-r` on each cell
 * host; horizontal row dividers are the cells' own `border-b`.
 *
 * Interactive: the header checkbox selects/clears all rows (with an
 * indeterminate middle state); a selected row tints purple (`state="selected"`
 * on every cell); the Active toggles flip live; and the three text columns
 * sort with a single active column (none → asc → desc → none). All content is
 * dummy data passed via `rows`.
 */
@Component({
  selector: 'app-table',
  imports: [TableHeaderCell, TableCellCheckbox, TableCellText, TableCellStatus, TableCellToggle, Tag],
  templateUrl: './table.html',
})
export class Table {
  /** The rows to render (dummy data). */
  readonly rows = input<TableRow[]>([]);

  /** Working copy so live edits (toggles) don't mutate the `rows` input. */
  private readonly data = linkedSignal<TableRow[]>(() => this.rows().map((r) => ({ ...r })));

  // ── Selection ─────────────────────────────────────────────────────────
  private readonly selectedIds = signal<ReadonlySet<string>>(new Set());

  protected isSelected(id: string): boolean {
    return this.selectedIds().has(id);
  }
  protected readonly allSelected = computed(() => {
    const rows = this.data();
    return rows.length > 0 && rows.every((r) => this.selectedIds().has(r.id));
  });
  protected readonly someSelected = computed(() => this.selectedIds().size > 0 && !this.allSelected());

  protected toggleAll(checked: boolean): void {
    this.selectedIds.set(checked ? new Set(this.data().map((r) => r.id)) : new Set());
  }
  protected toggleRow(id: string, checked: boolean): void {
    const next = new Set(this.selectedIds());
    checked ? next.add(id) : next.delete(id);
    this.selectedIds.set(next);
  }

  // ── Live "Active" toggles ───────────────────────────────────────────────
  protected setActive(id: string, active: boolean): void {
    this.data.update((rows) => rows.map((r) => (r.id === id ? { ...r, active } : r)));
  }

  // ── Sorting (single active column, exclusive) ──────────────────────────
  private readonly sortKey = signal<SortKey | null>(null);
  private readonly sortDir = signal<'asc' | 'desc'>('asc');

  /** Sort value to feed a column header (drives its arrow). */
  protected sortFor(key: SortKey): TableHeaderSort {
    return this.sortKey() === key ? this.sortDir() : 'none';
  }

  /** Header emitted a new tri-state value → make this the single active sort. */
  protected onSortChange(key: SortKey, value: TableHeaderSort): void {
    if (value === 'none') {
      if (this.sortKey() === key) this.sortKey.set(null);
      return;
    }
    this.sortKey.set(key);
    this.sortDir.set(value);
  }

  private sortText(r: TableRow, key: SortKey): string {
    return key === 'status' ? r.status.label : (r[key] as string);
  }

  /** Rows in display order (sorted when a column is active). */
  protected readonly displayRows = computed(() => {
    const key = this.sortKey();
    const rows = this.data();
    if (!key) return rows;
    const dir = this.sortDir() === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => this.sortText(a, key).localeCompare(this.sortText(b, key)) * dir);
  });
}
