import { Component, computed, input, model } from '@angular/core';
import { Checkbox } from '../checkbox/checkbox';

export type TableCellCheckboxState = 'default' | 'selected';
export type TableCellCheckboxAlign = 'left' | 'center' | 'right';

/**
 * TableCellCheckbox — the row-select checkbox cell for a data row. Mirrors
 * the Figma "table-cell / checkbox" set (node 474:3805): a single
 * `<app-checkbox>` in the shared cell frame. One of the per-content-type
 * cell components; it uses the same frame (background per state, bottom
 * divider, square corners) as `TableCellTags` / `TableCellStatus`.
 *
 * Simpler than the tag/status cells: Figma defines only State = Default /
 * Selected / Hover here — **no** "Inline editing" Type and **no** editing
 * overlay. Hover is a real CSS `:hover` (grey tint); `state="selected"` is
 * the persistent purple-tint row-selected surface. In Figma the checkbox is
 * unchecked when Default and checked when Selected — but `checked` is an
 * independent two-way model here so any pairing can be shown.
 *
 * Square by design — no corner radius — so cells tile cleanly in a table.
 * Centred content by default (Figma), overridable via `align`. Per-state
 * background tokens read per-variant from Figma (Default #fff, Hover #fbfbfb,
 * Selected #eff2fe). All visuals use @theme tokens.
 */
@Component({
  selector: 'app-table-cell-checkbox',
  imports: [Checkbox],
  templateUrl: './table-cell-checkbox.html',
})
export class TableCellCheckbox {
  /** Persistent visual state (Figma "State"). Hover is a live `:hover`, not a value here. */
  readonly state = input<TableCellCheckboxState>('default');
  /** Checked state of the inner checkbox. Two-way bindable via [(checked)]. */
  readonly checked = model(false);
  /** Mixed/partial state of the inner checkbox (e.g. a "select all" header). Two-way bindable. */
  readonly indeterminate = model(false);
  /** Disables the inner checkbox. */
  readonly disabled = input(false);
  /** Content alignment. Defaults to `center` (Figma) — checkbox columns are narrow. */
  readonly align = input<TableCellCheckboxAlign>('center');
  /**
   * When inside a table row, the hover tint should follow the whole row, not
   * the individual cell. Set this and mark the row `group/row`; the cell then
   * tints on `group-hover/row` instead of its own `:hover`.
   */
  readonly rowHover = input(false);

  protected readonly cellClasses = computed(() => {
    const hoverBg = this.rowHover() ? 'group-hover/row:bg-surface-level-05' : 'hover:bg-surface-level-05';
    const parts = [
      // Hook class is `ds-table-cell-checkbox`, NOT `table-cell` (that's a real
      // Tailwind display utility that would override `flex`).
      // Fixed 40×48 (Figma frame) — a checkbox is a narrow, fixed row-select
      // column, not a content column, so it does NOT stretch like the tag/text
      // cells. `[&_.checkbox]:gap-0` kills the inner atom's label gap (there's
      // no label here) so the box centres exactly in the 40px cell.
      'ds-table-cell-checkbox relative box-border flex items-center h-12 w-10 p-3 border-b border-border-transparent overflow-clip transition-colors duration-[120ms] [&_.checkbox]:gap-0',
    ];

    parts.push(
      this.align() === 'left'
        ? 'justify-start'
        : this.align() === 'right'
          ? 'justify-end'
          : 'justify-center',
    );

    parts.push(
      this.state() === 'selected'
        ? 'bg-surface-primary-level-1'
        : `bg-surface ${hoverBg}`,
    );
    return parts.join(' ');
  });
}
