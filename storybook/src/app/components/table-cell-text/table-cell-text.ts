import { Component, computed, input } from '@angular/core';
import { Avatar, type AvatarVariant } from '../avatar/avatar';

export type TableCellTextState = 'default' | 'selected' | 'editing';
export type TableCellTextAlign = 'left' | 'center' | 'right';

/**
 * TableCellText — the "text + icons + badge" content cell for a data row.
 * Mirrors the Figma "table-cell / text + icons + badge" set (node
 * 2861:14117): an optional leading icon, a text label, an optional trailing
 * icon, and an optional neutral count badge. Second of the per-content-type
 * cell components (after {@link TableCellTags}); it reuses that component's
 * exact cell frame (state / border / editable overlay / empty) and only
 * swaps the content.
 *
 * Figma exposes the content as four independent booleans (Left icon / Label /
 * Right icon / Badge count) — reproduced 1:1 here as `showLeftIcon`,
 * `showLabel`, `showRightIcon`, `showBadge`. The two icon slots are the
 * design system's swappable placeholder (rendered as the same bordered
 * rounded square used by `TableHeaderCell`'s leading-icon slot, for a
 * consistent table family); project a real glyph via `[leftIcon]` /
 * `[rightIcon]` to override. The badge is Figma's "badge count" chip
 * (node 433:6506): a neutral `action/transparent` pill, not the standalone
 * `IconBadge`.
 *
 * Square by design — no corner radius — so cells tile cleanly in a table
 * (the isolated Figma component draws a radius; a real cell in a grid does
 * not). The rounding lives on the inline-editing overlay, not the cell.
 *
 * Figma axes captured here (identical to {@link TableCellTags}):
 *  - `state` — Default (white), Selected (purple tint), Editing (grey +
 *    inset overlay). Hover is a real CSS `:hover` (grey tint).
 *  - `editable` — Figma's Type = "Inline editing" (vs "Regular"). Only an
 *    editable cell shows the rounded inset overlay: on hover and
 *    persistently in the `editing` state.
 *  - `empty` — Figma "table-cell / empty": a "-" placeholder in disabled
 *    colour instead of content.
 *
 * `align` (left/center/right) is an extension beyond the Figma set — numeric
 * columns right-align — consistent with TableHeaderCell / TableCellTags.
 *
 * Per-state background tokens were read per-variant from Figma (Default
 * #fff, Hover/Editing #fbfbfb, Selected #eff2fe). All visuals use @theme
 * tokens via Tailwind.
 */
@Component({
  selector: 'app-table-cell-text',
  imports: [Avatar],
  templateUrl: './table-cell-text.html',
})
export class TableCellText {
  /** Persistent visual state (Figma "State"). Hover is a live `:hover`, not a value here. */
  readonly state = input<TableCellTextState>('default');
  /** Figma Type = "Inline editing" — gates the `editing` state / overlay. */
  readonly editable = input(false);
  /** Content alignment (extension for numeric columns). */
  readonly align = input<TableCellTextAlign>('left');

  /** Empty state — render a "-" placeholder in disabled colour instead of content (Figma "table-cell / empty"). */
  readonly empty = input(false);
  /**
   * When inside a table row, hover follows the whole row: set this and mark the
   * row `group/row` so the cell tints on `group-hover/row` instead of `:hover`.
   */
  readonly rowHover = input(false);

  // ── Content toggles (Figma booleans) ─────────────────────────────────
  /**
   * Show a leading avatar instead of / before the icon (Figma "Avatar"
   * boolean — the "assigned agent" column). Uses the smallest avatar we have
   * (`xs`, 24px). Avatar content is set via `avatarVariant` / `avatarInitials`
   * / `avatarSrc`; the name comes from `label`.
   */
  readonly showAvatar = input(false);
  /** Figma "Left icon" — show the leading icon slot (placeholder square, overridable via `[leftIcon]`). */
  readonly showLeftIcon = input(true);
  /** Figma "Label" — show the text label. */
  readonly showLabel = input(true);
  /** Figma "Right icon" — show the trailing icon slot (placeholder square, overridable via `[rightIcon]`). */
  readonly showRightIcon = input(true);
  /** Figma "Badge count" — show the trailing count badge. */
  readonly showBadge = input(true);

  // ── Content values ───────────────────────────────────────────────────
  /** The label text (Figma default "table-cell"). */
  readonly label = input('table-cell');
  /** The badge count text (Figma default "2"). */
  readonly badge = input('2');

  // ── Avatar content (used when `showAvatar`) ───────────────────────────
  /** Avatar variant (Figma Avatar "Variant"). */
  readonly avatarVariant = input<AvatarVariant>('initials');
  /** Avatar initials (used when `avatarVariant="initials"`). */
  readonly avatarInitials = input('AB');
  /** Avatar image URL (used when `avatarVariant="image"`). */
  readonly avatarSrc = input<string>();

  protected readonly isEditing = computed(() => this.editable() && this.state() === 'editing');

  /**
   * The inset rounded overlay — the inline-editing affordance. Only
   * inline-editing (`editable`) cells get it: shown on hover (a "you can
   * edit this" hint) and persistently while in the `editing` state. A
   * Regular cell never shows it. Rounding lives here, not on the (square)
   * cell. Optional edit controls project via `[cellAction]`.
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
      // NB: hook class is `ds-table-cell-text`, NOT `table-cell` — `table-cell`
      // is a real Tailwind display utility (display:table-cell) and would
      // override `flex`, killing gap/alignment. `group` enables the
      // editable cell's hover overlay (`group-hover`).
      'ds-table-cell-text group relative box-border flex items-center gap-1 h-12 w-full p-3 border-b border-border-transparent overflow-clip transition-colors duration-[120ms]',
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
        // Inline-editing resting surface; the tint overlay is a separate layer.
        parts.push(this.editable() ? 'bg-surface-level-05' : `bg-surface ${hoverBg}`);
        break;
      default:
        parts.push(`bg-surface ${hoverBg}`);
    }
    return parts.join(' ');
  });
}
