import { Component, computed, input } from '@angular/core';

export type SpinnerSize = 16 | 20 | 24 | 32 | 40;

/**
 * Spinner — the design-system loading indicator. Mirrors the Figma
 * "Spinner" component (node 7463:49270): a 4px-thick ring (at Figma's
 * 48px base size — 1/12 of the diameter, kept proportional here) filled
 * with an angular/conic gradient that fades from transparent to solid
 * `action/primary` as it sweeps clockwise, plus a small solid highlight
 * dot ("Ellipse 8 (Stroke)") at the leading edge. The whole assembly
 * rotates via CSS animation.
 *
 * Built with a masked `conic-gradient` div for the ring (not inline SVG —
 * SVG has no native conic/angular gradient paint), plus the dot as a real
 * inline SVG using Figma's exact bezier path, not a CSS-drawn circle.
 *
 * Figma's own file only defines the 48px instance; the 16/20/24/32/40
 * sizes are AI-defined per the requested size set, keeping the ring's
 * stroke-to-diameter ratio and the dot's relative position/size from the
 * 48px original (all expressed as proportions, so they scale exactly).
 */
@Component({
  selector: 'app-spinner',
  templateUrl: './spinner.html',
})
export class Spinner {
  /** Diameter in pixels — one of the design system's five sizes. */
  readonly size = input<SpinnerSize>(24);

  /** Ring stroke width, proportional to Figma's 4px-at-48px ratio (1/12). */
  protected readonly strokeWidth = computed(() => this.size() / 12);
}
