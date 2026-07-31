import { Component, input } from '@angular/core';

/**
 * ModalTitle — the title text block that sits in a modal header. Mirrors the
 * Figma "modal-title" component set (node `1086:12879`). Figma modelled the
 * two states as a variant literally named "Property 1" (Default / "with
 * secondary text"); that is an un-renamed default, so it is exposed here as a
 * plain boolean `secondaryText` (and renamed to `secondaryText` in Figma to
 * match).
 *
 * - `secondaryText = false` → a single medium title line (`body/M/medium`).
 * - `secondaryText = true`  → the title plus a smaller secondary line
 *   (`body/S/regular`, `text/base/secondary`).
 *
 * Pure text atom — no interaction. Reused by {@link ModalHeader}. All visuals
 * come from `@theme` design tokens via Tailwind utilities.
 */
@Component({
  selector: 'app-modal-title',
  templateUrl: './modal-title.html',
})
export class ModalTitle {
  /** Primary title text (Figma "Title"). */
  readonly title = input('Title');
  /** Secondary/subtitle text, shown only when `secondaryText` is true (Figma "Secondary"). */
  readonly secondary = input('Title');
  /** Show the secondary line (Figma variant "with secondary text"). */
  readonly secondaryText = input(false);
}
