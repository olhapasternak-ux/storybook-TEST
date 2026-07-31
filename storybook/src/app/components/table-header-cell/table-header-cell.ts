import { Component, computed, input, model, output } from '@angular/core';
import { Checkbox } from '../checkbox/checkbox';

export type TableHeaderCellType = 'default' | 'action' | 'checkbox';
export type TableHeaderCellTone = 'grey' | 'white';
export type TableHeaderCellAlign = 'left' | 'center' | 'right';
export type TableHeaderSort = 'none' | 'asc' | 'desc';

/**
 * TableHeaderCell — a single column-header cell for the data table.
 * Mirrors the Figma "table-head" component set (node 2891:12889):
 * property `type` (default / action / checkbox) × `State` (Default / Hover).
 *
 * Figma's three types, 1:1:
 *  - `default`  — the normal column header: optional leading icon slot
 *    (`leftIcon`, the same 1.5px bordered rounded-xs placeholder box used by
 *    SelectListItem — Figma's "chip input + label" slot, NOT a checkbox),
 *    the projected label, and an optional sort control (`ic/arrows/down-small`).
 *  - `action`   — a 40×40 cell holding a transparent icon button; Figma's own
 *    default glyph is `ic/outline/add-plus` (real vector inlined below).
 *  - `checkbox` — a 40×40 cell holding the real design-system <app-checkbox>
 *    (select-all), reused instead of Figma's static grey placeholder square
 *    (same reasoning as SelectListItem's multiSelect box).
 *
 * Extensions beyond the current Figma component, requested for the table:
 *  - `tone` — `grey` (Figma's surface/base/1-level #f6f6f7) and a new `white`
 *    tone (surface #fff) for tables that sit on a tinted/!grey background.
 *  - `align` — left / center / right (right is the usual choice for numeric
 *    columns); Figma only draws left.
 *  - `sort` — Figma shows a single static down arrow; here it is a real
 *    tri-state control: `none` (resting, dimmed) → `asc` (arrow flipped up) →
 *    `desc` (arrow down) → `none`. The glyph is Figma's exact vector.
 *  - `info` — optional info/tooltip trigger after the label, reusing the real
 *    Figma info glyph already inlined in InputLabel.
 *
 * Hover is a real CSS pseudo-state. The `default` cell only reacts to hover
 * when it is `sortable` (an inert header shouldn't feign interactivity);
 * `action`'s hover lives on its inner transparent button, and `checkbox`
 * delegates hover to <app-checkbox>. Per-state colours were read per-variant
 * from Figma (not inferred from the aggregate token list). All visuals use
 * @theme tokens via Tailwind utilities.
 */
@Component({
  selector: 'app-table-header-cell',
  imports: [Checkbox],
  templateUrl: './table-header-cell.html',
})
export class TableHeaderCell {
  /** Cell kind (Figma "type"). */
  readonly type = input<TableHeaderCellType>('default');
  /** Surface tone: `grey` (Figma) or the new `white`. */
  readonly tone = input<TableHeaderCellTone>('grey');
  /** Content alignment for the `default` type. */
  readonly align = input<TableHeaderCellAlign>('left');

  // ── default type ──────────────────────────────────────────────
  /** Show the leading icon slot (Figma "showLeftIcon", default true). */
  readonly leftIcon = input(true);
  /** Show the projected label text (Figma "label", default true). */
  readonly label = input(true);
  /** Enable the sort control (renders the arrow, makes the cell interactive). */
  readonly sortable = input(false);
  /** Sort state. Two-way bindable via [(sort)]. */
  readonly sort = model<TableHeaderSort>('none');
  /** Show the info/tooltip trigger after the label. */
  readonly info = input(false);

  // ── checkbox type ─────────────────────────────────────────────
  /** Select-all checked state (checkbox type). Two-way bindable. */
  readonly checked = model(false);
  /** Select-all mixed state (checkbox type). Two-way bindable. */
  readonly indeterminate = model(false);

  /** Disables the cell / its control. */
  readonly disabled = input(false);

  /** Emitted when the `action` type's button is pressed. */
  readonly action = output<void>();

  /** ARIA sort value for the column header (only when sortable). */
  protected readonly ariaSort = computed(() => {
    if (!this.sortable()) return null;
    return this.sort() === 'asc' ? 'ascending' : this.sort() === 'desc' ? 'descending' : 'none';
  });

  protected readonly cellClasses = computed(() => {
    const grey = this.tone() === 'grey';
    const parts = [
      'table-header-cell box-border flex items-center border-b border-border-transparent transition-colors duration-[120ms] text-body-sm-medium text-text-secondary',
      grey ? 'bg-surface-level-1' : 'bg-surface',
    ];

    switch (this.type()) {
      case 'action':
      case 'checkbox':
        parts.push('size-10 shrink-0 justify-center');
        break;
      default: {
        parts.push('h-10 w-full min-w-0 gap-1.5 px-3 py-2');
        parts.push(
          this.align() === 'center'
            ? 'justify-center'
            : this.align() === 'right'
              ? 'justify-end'
              : 'justify-start',
        );
        if (this.sortable() && !this.disabled()) {
          // Sortable header behaves like a button: hover feedback + pointer.
          parts.push(grey ? 'hover:bg-surface-level-2' : 'hover:bg-surface-level-1');
          parts.push('cursor-pointer focus-visible:outline-none focus-visible:shadow-focus');
        }
        if (this.disabled()) parts.push('text-text-disabled');
      }
    }
    return parts.join(' ');
  });

  protected toggleSort(): void {
    if (!this.sortable() || this.disabled()) return;
    this.sort.update((s) => (s === 'none' ? 'asc' : s === 'asc' ? 'desc' : 'none'));
  }

  protected onAction(): void {
    if (this.disabled()) return;
    this.action.emit();
  }
}
