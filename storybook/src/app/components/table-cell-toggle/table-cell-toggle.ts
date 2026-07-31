import { Component, computed, input, model } from '@angular/core';
import { Switch } from '../switch/switch';

export type TableCellToggleState = 'default' | 'selected';
export type TableCellToggleAlign = 'left' | 'center' | 'right';

/**
 * TableCellToggle — the on/off toggle cell for a data row. Mirrors the Figma
 * "table-cell / toggle" set (node 2871:12278): a single `<app-switch>` in the
 * shared cell frame. One of the per-content-type cell components; it reuses
 * the same frame (background per state, bottom divider, square corners) as
 * `TableCellTags` / `TableCellStatus` / `TableCellCheckbox`.
 *
 * Simpler than the tag/status cells: Figma defines only State = Default /
 * Selected / Hover here — **no** "Inline editing" Type and **no** editing
 * overlay. Hover is a real CSS `:hover` (grey tint); `state="selected"` is
 * the persistent purple-tint row-selected surface. The Figma renders show
 * the switch On in every state, but `checked` is an independent two-way
 * model here so on/off can be shown against any cell state.
 *
 * Square by design — no corner radius — so cells tile cleanly in a table.
 * Left-aligned content by default (Figma), overridable via `align`. Per-state
 * background tokens read per-variant from Figma (Default #fff, Hover #fbfbfb,
 * Selected #eff2fe). All visuals use @theme tokens.
 */
@Component({
  selector: 'app-table-cell-toggle',
  imports: [Switch],
  templateUrl: './table-cell-toggle.html',
})
export class TableCellToggle {
  /** Persistent visual state (Figma "State"). Hover is a live `:hover`, not a value here. */
  readonly state = input<TableCellToggleState>('default');
  /** On/off state of the inner switch. Two-way bindable via [(checked)]. */
  readonly checked = model(false);
  /** Disables the inner switch. */
  readonly disabled = input(false);
  /** Content alignment. Defaults to `left` (Figma). */
  readonly align = input<TableCellToggleAlign>('left');
  /**
   * When inside a table row, hover follows the whole row: set this and mark the
   * row `group/row` so the cell tints on `group-hover/row` instead of `:hover`.
   */
  readonly rowHover = input(false);

  protected readonly cellClasses = computed(() => {
    const hoverBg = this.rowHover() ? 'group-hover/row:bg-surface-level-05' : 'hover:bg-surface-level-05';
    const parts = [
      // Hook class is `ds-table-cell-toggle`, NOT `table-cell` (that's a real
      // Tailwind display utility that would override `flex`).
      'ds-table-cell-toggle relative box-border flex items-center gap-2 h-12 w-full p-3 border-b border-border-transparent overflow-clip transition-colors duration-[120ms]',
    ];

    parts.push(
      this.align() === 'center'
        ? 'justify-center'
        : this.align() === 'right'
          ? 'justify-end'
          : 'justify-start',
    );

    parts.push(
      this.state() === 'selected'
        ? 'bg-surface-primary-level-1'
        : `bg-surface ${hoverBg}`,
    );
    return parts.join(' ');
  });
}
