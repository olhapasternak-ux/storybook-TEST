import { Component, computed, input } from '@angular/core';

export type TableCellTagsState = 'default' | 'selected' | 'editing';
export type TableCellTagsAlign = 'left' | 'center' | 'right';

/**
 * TableCellTags — the tag-content cell for a data row. Mirrors the Figma
 * "table-cell / tag" set (node 2871:12306): a row of neutral <app-tag>
 * chips + overflow. This is the first of several per-content-type cell
 * components (tags, text + icons + badge, avatar, checkbox, toggle,
 * button, …); each owns its content and shares the same cell frame
 * (state / size / border / empty). Tag chips are the project's own
 * `Atoms/Tag` (`status="gray"`, `icon=false`), projected via `<ng-content>`.
 *
 * Square by design — no corner radius — so cells tile cleanly in a table
 * (the isolated Figma component draws a radius; a real cell in a grid does
 * not). Confirmed with the design team.
 *
 * Figma axes captured here:
 *  - `state` — Default (white), Selected (purple tint), Editing (grey +
 *    inset overlay). Hover is a real CSS `:hover` (grey tint), so a live
 *    cell reacts to the pointer; the persistent states are the prop.
 *  - `editable` — Figma's Type = "Inline editing" (vs "Regular"). Only an
 *    editable cell shows the rounded inset overlay: on hover (a "you can
 *    edit this" hint) and persistently in the `editing` state.
 *  - `empty` — Figma "table-cell / empty": a "-" placeholder in disabled
 *    colour instead of content.
 *
 * `align` (left/center/right) is an extension beyond the tag set — numeric
 * columns right-align — consistent with TableHeaderCell's `align`.
 *
 * Per-state background tokens were read per-variant from Figma (Default
 * #fff, Hover/Editing #fbfbfb, Selected #eff2fe), not inferred from the
 * aggregate token list. All visuals use @theme tokens via Tailwind.
 */
@Component({
  selector: 'app-table-cell-tags',
  templateUrl: './table-cell-tags.html',
})
export class TableCellTags {
  /** Persistent visual state (Figma "State"). Hover is a live `:hover`, not a value here. */
  readonly state = input<TableCellTagsState>('default');
  /** Figma Type = "Inline editing" — gates the `editing` state / overlay. */
  readonly editable = input(false);
  /** Content alignment (extension for numeric columns). */
  readonly align = input<TableCellTagsAlign>('left');

  /** Empty state — render a "-" placeholder in disabled colour instead of content (Figma "table-cell / empty"). */
  readonly empty = input(false);

  protected readonly isEditing = computed(() => this.editable() && this.state() === 'editing');

  /**
   * The inset dark-grey rounded overlay — the inline-editing affordance.
   * Only inline-editing (`editable`) cells get it: shown on hover (a "you
   * can edit this" hint) and persistently while in the `editing` state.
   * A Regular cell never shows it. Rounding lives here, not on the (square)
   * cell. Confirmed with the design team.
   */
  protected readonly overlayClasses = computed(() => {
    const base =
      'absolute inset-[4px_4px_3px_4px] items-center justify-end gap-1 p-2 rounded-default bg-action-transparent pointer-events-none [&_[cellAction]]:pointer-events-auto';
    // Editing → always visible; otherwise reveal on cell hover only.
    const visibility = this.state() === 'editing' ? 'flex' : 'hidden group-hover:flex';
    return `${base} ${visibility}`;
  });

  protected readonly cellClasses = computed(() => {
    const parts = [
      // NB: hook class is `ds-table-cell-tags`, NOT `table-cell` — `table-cell`
      // is a real Tailwind display utility (display:table-cell) and would
      // override `flex`, killing gap/alignment. `group` enables the
      // editable cell's hover overlay (`group-hover`).
      'ds-table-cell-tags group relative box-border flex items-center gap-2 h-12 w-full p-3 border-b border-border-transparent overflow-clip transition-colors duration-[120ms]',
    ];

    parts.push(
      this.align() === 'center'
        ? 'justify-center'
        : this.align() === 'right'
          ? 'justify-end'
          : 'justify-start',
    );

    switch (this.state()) {
      case 'selected':
        parts.push('bg-surface-primary-level-1');
        break;
      case 'editing':
        // Inline-editing resting surface; the tint overlay is a separate layer.
        parts.push(this.editable() ? 'bg-surface-level-05' : 'bg-surface hover:bg-surface-level-05');
        break;
      default:
        parts.push('bg-surface hover:bg-surface-level-05');
    }
    return parts.join(' ');
  });
}
