import { Component, HostBinding, input } from '@angular/core';

export interface NavIconVector {
  /** Native viewBox of this vector's own SVG export (Figma positions each sub-path independently, not on one shared canvas). */
  viewBox: string;
  /** Path `d` data, copied 1:1 from Figma's per-vector SVG export. */
  d: string;
  /** CSS `inset` shorthand (Figma's own per-vector inset %, inside the icon's square frame) — the *tight* content bounding box. */
  inset: string;
  /**
   * CSS `inset` shorthand, negative, expanding beyond `inset`'s tight box back
   * out to the exported asset's own (stroke-padded) viewBox — Figma's own
   * generated code wraps every vector in this second box (e.g. `inset-[-15%_-53.06%_-15%_-53.07%]`)
   * because open, stroke-only paths export with extra canvas margin around
   * the stroke. Omitting it (as this component originally did) force-stretches
   * that padded viewBox into the tight box via `preserveAspectRatio="none"`,
   * squashing thin sliver vectors until they look like disconnected fragments
   * — confirmed on `usersGroup`'s Clients icon against Figma node 355:1321.
   */
  pad?: string;
}

/**
 * NavIcon — internal rendering helper, not a public design-system
 * component (no stories/mdx). Figma composes each multi-path icon (e.g.
 * "ic/outline/users-group", "ic/outline/settings") from several
 * independently-positioned vectors, each with its own native viewBox and
 * its own inset % inside a shared square icon frame — not one path on a
 * unified canvas. Reconstructing that exactly (one absolutely-positioned
 * `<svg>` per vector, sized via `inset`) is closer to Figma's own source
 * than hand-merging path coordinates into a single viewBox, and avoids
 * introducing drift.
 */
@Component({
  selector: 'app-nav-icon',
  template: `
    @for (v of vectors(); track v.d) {
      <span class="nav-icon__vector" [style.inset]="v.inset">
        <span class="nav-icon__vector-pad" [style.inset]="v.pad ?? '0'">
          <svg [attr.viewBox]="v.viewBox" preserveAspectRatio="none" width="100%" height="100%" fill="none">
            <path [attr.d]="v.d" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </span>
    }
  `,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    .nav-icon__vector,
    .nav-icon__vector-pad {
      position: absolute;
      display: block;
    }
  `,
})
export class NavIcon {
  readonly vectors = input.required<NavIconVector[]>();
  /** Square box size in px (Figma's icon frame is always square here). */
  readonly size = input(20);

  @HostBinding('style.width.px') get width(): number {
    return this.size();
  }
  @HostBinding('style.height.px') get height(): number {
    return this.size();
  }
}
