import { Component, computed, input } from '@angular/core';

export type TableCellStatusState = 'default' | 'selected' | 'editing';
export type TableCellStatusAlign = 'left' | 'center' | 'right';

/**
 * TableCellStatus — the status-tag cell for a data row. Mirrors the Figma
 * "table-cell / status" set (node 2899:16897): a single status `<app-tag>`
 * chip (Figma `status="blue"`, Weak, with the leading dot). One of the
 * per-content-type cell components; it shares the exact same cell frame as
 * `TableCellTags` (state / border / editable overlay / empty) — only the
 * projected content differs (one status tag vs a row of neutral tags).
 *
 * Square by design — no corner radius — so cells tile cleanly in a table
 * (the isolated Figma component draws a radius; a real cell in a grid does
 * not). Confirmed with the design team.
 *
 * Figma axes captured here (identical to the tag cell):
 *  - `state` — Default (white), Selected (purple tint), Editing (grey +
 *    inset overlay). Hover is a real CSS `:hover` (grey tint).
 *  - `editable` — Figma's Type = "Inline editing" (vs "Regular"). Only an
 *    editable cell shows the rounded inset overlay: on hover and persistently
 *    in the `editing` state.
 *  - `empty` — a "-" placeholder in disabled colour instead of content.
 *
 * `align` (left/center/right) is a cell-family extension for numeric columns,
 * consistent with `TableHeaderCell` / `TableCellTags`.
 *
 * Per-state background tokens were read per-variant from Figma (Default
 * #fff, Hover/Editing #fbfbfb, Selected #eff2fe); the status tag reads
 * #cefafe / #007595 (Figma `surface/accent/1`, `text/accent`, i.e. the
 * project's `Tag status="blue"`). All visuals use @theme tokens.
 */
@Component({
  selector: 'app-table-cell-status',
  templateUrl: './table-cell-status.html',
})
export class TableCellStatus {
  /** Persistent visual state (Figma "State"). Hover is a live `:hover`, not a value here. */
  readonly state = input<TableCellStatusState>('default');
  /** Figma Type = "Inline editing" — gates the `editing` state / overlay. */
  readonly editable = input(false);
  /** Content alignment (extension for numeric columns). */
  readonly align = input<TableCellStatusAlign>('left');

  /** Empty state — render a "-" placeholder in disabled colour instead of content. */
  readonly empty = input(false);
  /**
   * When inside a table row, hover follows the whole row: set this and mark the
   * row `group/row` so the cell tints on `group-hover/row` instead of `:hover`.
   */
  readonly rowHover = input(false);

  protected readonly isEditing = computed(() => this.editable() && this.state() === 'editing');

  /**
   * The inset dark-grey rounded overlay — the inline-editing affordance.
   * Only inline-editing (`editable`) cells get it: shown on hover and
   * persistently while in the `editing` state. Rounding lives here, not on
   * the (square) cell.
   */
  protected readonly overlayClasses = computed(() => {
    const base =
      'absolute inset-[4px_4px_3px_4px] items-center justify-end gap-1 p-2 rounded-default bg-action-transparent pointer-events-none [&_[cellAction]]:pointer-events-auto';
    const visibility = this.state() === 'editing' ? 'flex' : 'hidden group-hover:flex';
    return `${base} ${visibility}`;
  });

  protected readonly cellClasses = computed(() => {
    const parts = [
      // NB: hook class is `ds-table-cell-status`, NOT `table-cell` — `table-cell`
      // is a real Tailwind display utility (display:table-cell) and would
      // override `flex`. `group` enables the editable cell's hover overlay.
      'ds-table-cell-status group relative box-border flex items-center gap-2 h-12 w-full p-3 border-b border-border-transparent overflow-clip transition-colors duration-[120ms]',
    ];

    parts.push(
      this.align() === 'center'
        ? 'justify-center'
        : this.align() === 'right'
          ? 'justify-end'
          : 'justify-start',
    );

    const hoverBg = this.rowHover() ? 'group-hover/row:bg-surface-level-05' : 'hover:bg-surface-level-05';
    switch (this.state()) {
      case 'selected':
        parts.push('bg-surface-primary-level-1');
        break;
      case 'editing':
        parts.push(this.editable() ? 'bg-surface-level-05' : `bg-surface ${hoverBg}`);
        break;
      default:
        parts.push(`bg-surface ${hoverBg}`);
    }
    return parts.join(' ');
  });
}
