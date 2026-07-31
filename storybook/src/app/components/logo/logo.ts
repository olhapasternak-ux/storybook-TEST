import { Component, computed, input } from '@angular/core';

export type LogoBrand = 'xilo' | 'qms' | 'ai';
export type LogoType = 'horizontal' | 'vertical' | 'badge';
export type LogoColor = 'texture' | 'white' | 'black' | 'purple' | 'light-purple';
export type LogoSize = 's' | 'xs';

/** Explicit pixel box — not left/top/right/bottom insets. `<img>` is a
 * replaced element: an absolutely-positioned replaced element with
 * `width/height: auto` does NOT stretch to fill opposing inset
 * constraints the way a non-replaced box would (per the CSS2.1 §10.3.8/
 * §10.6.4 replaced-element sizing rules) — these SVGs also report no
 * intrinsic size (`naturalWidth/Height` fall back to the UA default,
 * 300×150), so an unset dimension silently became 150px instead of
 * resolving from its insets. Precomputing top/left/width/height in px
 * from Figma's own inset percentages sidesteps the replaced-element
 * sizing algorithm entirely. */
interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

/** `topPct`/`rightPct`/`bottomPct`/`leftPct` are Figma's own inset fractions (0–1) for a `containerW`×`containerH` box. */
function overlayBox(containerW: number, containerH: number, topPct: number, rightPct: number, bottomPct: number, leftPct: number): Box {
  return {
    top: containerH * topPct,
    left: containerW * leftPct,
    width: containerW * (1 - leftPct - rightPct),
    height: containerH * (1 - topPct - bottomPct),
  };
}

type LogoVariant =
  /** A single fully-flattened vector (badge shape + wordmark baked into one SVG by Figma itself). */
  | { kind: 'single'; src: string; width: number; height: number }
  /** Mark + label as two real vectors, laid out via flexbox (row = horizontal, column = vertical). */
  | { kind: 'flex'; direction: 'row' | 'column'; mark: string; label: string; markSize: number; labelWidth: number; labelHeight: number }
  /** A badge background vector with a wordmark vector overlaid at a specific box (two separate real vectors, composed). */
  | { kind: 'layered'; base: string; overlay: string; overlayBox: Box; width: number; height: number }
  /** Flattened raster export — used only for `texture`, whose conic/mesh-gradient effect (dozens of masked, rotated, skewed layers per glyph in Figma) can't be reconstructed as real vector markup without drifting from the source. */
  | { kind: 'raster'; src: string };

const XILO_BADGE_OVERLAY = overlayBox(56, 24, 0.25, 0.1071, 0.25, 0.1071);
const QMS_BADGE_OVERLAY = overlayBox(54, 24, 0.2083, 0.1111, 0.2083, 0.1111);
const QMS_LIGHT_PURPLE_OVERLAY = overlayBox(54, 24, 0.2088, 0.1111, 0.2078, 0.1111);
const AI_XS_OVERLAY = overlayBox(24, 18, 0.25, 0.1661, 0.3333, 0.2297);

/** brand → color → type(+size) → variant. Only combinations Figma actually defines exist here. */
const VARIANTS: Record<string, LogoVariant> = {
  // ── xilo (node 364:1854) — mark 24x24, label 44x12, badge 56x24 ────────
  'xilo|white|horizontal': { kind: 'flex', direction: 'row', mark: 'logos/xilo/parts/white-mark.svg', label: 'logos/xilo/parts/white-label.svg', markSize: 24, labelWidth: 44, labelHeight: 12 },
  'xilo|white|vertical': { kind: 'flex', direction: 'column', mark: 'logos/xilo/parts/white-mark.svg', label: 'logos/xilo/parts/white-label.svg', markSize: 24, labelWidth: 44, labelHeight: 12 },
  'xilo|white|badge': { kind: 'single', src: 'logos/xilo/parts/white-badge-single.svg', width: 56, height: 24 },
  'xilo|black|horizontal': { kind: 'flex', direction: 'row', mark: 'logos/xilo/parts/black-mark.svg', label: 'logos/xilo/parts/black-label.svg', markSize: 24, labelWidth: 44, labelHeight: 12 },
  'xilo|black|vertical': { kind: 'flex', direction: 'column', mark: 'logos/xilo/parts/black-mark.svg', label: 'logos/xilo/parts/black-label.svg', markSize: 24, labelWidth: 44, labelHeight: 12 },
  'xilo|black|badge': { kind: 'layered', base: 'logos/xilo/parts/black-badge-base.svg', overlay: 'logos/xilo/parts/black-badge-overlay.svg', overlayBox: XILO_BADGE_OVERLAY, width: 56, height: 24 },
  'xilo|purple|horizontal': { kind: 'flex', direction: 'row', mark: 'logos/xilo/parts/purple-mark.svg', label: 'logos/xilo/parts/purple-label.svg', markSize: 24, labelWidth: 44, labelHeight: 12 },
  'xilo|purple|vertical': { kind: 'flex', direction: 'column', mark: 'logos/xilo/parts/purple-mark.svg', label: 'logos/xilo/parts/purple-label.svg', markSize: 24, labelWidth: 44, labelHeight: 12 },
  'xilo|purple|badge': { kind: 'layered', base: 'logos/xilo/parts/purple-badge-base.svg', overlay: 'logos/xilo/parts/purple-badge-overlay.svg', overlayBox: XILO_BADGE_OVERLAY, width: 56, height: 24 },
  'xilo|texture|horizontal': { kind: 'raster', src: 'logos/xilo/texture-horizontal.png' },
  'xilo|texture|vertical': { kind: 'raster', src: 'logos/xilo/texture-vertical.png' },
  'xilo|texture|badge': { kind: 'raster', src: 'logos/xilo/texture-badge.png' },

  // ── qms (node 3736:806) — mark 24x24, label 42x14, badge 54x24, no vertical ──
  'qms|white|horizontal': { kind: 'flex', direction: 'row', mark: 'logos/qms/parts/white-mark.svg', label: 'logos/qms/parts/white-label.svg', markSize: 24, labelWidth: 42, labelHeight: 14 },
  'qms|white|badge': { kind: 'single', src: 'logos/qms/parts/white-badge-single.svg', width: 54, height: 24 },
  'qms|black|horizontal': { kind: 'flex', direction: 'row', mark: 'logos/qms/parts/black-mark.svg', label: 'logos/qms/parts/black-label.svg', markSize: 24, labelWidth: 42, labelHeight: 14 },
  'qms|black|badge': { kind: 'layered', base: 'logos/qms/parts/black-badge-base.svg', overlay: 'logos/qms/parts/black-badge-overlay.svg', overlayBox: QMS_BADGE_OVERLAY, width: 54, height: 24 },
  'qms|purple|horizontal': { kind: 'flex', direction: 'row', mark: 'logos/qms/parts/purple-mark.svg', label: 'logos/qms/parts/purple-label.svg', markSize: 24, labelWidth: 42, labelHeight: 14 },
  'qms|purple|badge': { kind: 'layered', base: 'logos/qms/parts/purple-badge-base.svg', overlay: 'logos/qms/parts/purple-badge-overlay.svg', overlayBox: QMS_BADGE_OVERLAY, width: 54, height: 24 },
  'qms|light-purple|badge': { kind: 'layered', base: 'logos/qms/parts/light-purple-badge-base.svg', overlay: 'logos/qms/parts/light-purple-badge-overlay.svg', overlayBox: QMS_LIGHT_PURPLE_OVERLAY, width: 54, height: 24 },
  'qms|texture|horizontal': { kind: 'raster', src: 'logos/qms/texture-horizontal.png' },
  'qms|texture|badge': { kind: 'raster', src: 'logos/qms/texture-badge.png' },

  // ── ai (node 2028:12958) — mark 24x24, label 29x15, badge s=32x24 / xs=24x18, no vertical ──
  'ai|white|horizontal|s': { kind: 'flex', direction: 'row', mark: 'logos/ai/parts/white-mark.svg', label: 'logos/ai/parts/white-label.svg', markSize: 24, labelWidth: 29, labelHeight: 15 },
  'ai|white|badge|s': { kind: 'single', src: 'logos/ai/parts/s-white-badge-single.svg', width: 32, height: 24 },
  'ai|white|badge|xs': { kind: 'single', src: 'logos/ai/parts/xs-white-badge-single.svg', width: 24, height: 18 },
  'ai|black|horizontal|s': { kind: 'flex', direction: 'row', mark: 'logos/ai/parts/black-mark.svg', label: 'logos/ai/parts/black-label.svg', markSize: 24, labelWidth: 29, labelHeight: 15 },
  'ai|black|badge|s': { kind: 'single', src: 'logos/ai/parts/s-black-badge-single.svg', width: 32, height: 24 },
  'ai|black|badge|xs': { kind: 'single', src: 'logos/ai/parts/xs-black-badge-single.svg', width: 24, height: 18 },
  'ai|purple|horizontal|s': { kind: 'flex', direction: 'row', mark: 'logos/ai/parts/purple-mark.svg', label: 'logos/ai/parts/purple-label.svg', markSize: 24, labelWidth: 29, labelHeight: 15 },
  'ai|purple|badge|s': { kind: 'single', src: 'logos/ai/parts/s-purple-badge-single.svg', width: 32, height: 24 },
  'ai|purple|badge|xs': { kind: 'layered', base: 'logos/ai/parts/xs-purple-badge-base.svg', overlay: 'logos/ai/parts/xs-purple-badge-overlay.svg', overlayBox: AI_XS_OVERLAY, width: 24, height: 18 },
  'ai|light-purple|badge|s': { kind: 'single', src: 'logos/ai/parts/s-light-purple-badge-single.svg', width: 32, height: 24 },
  'ai|light-purple|badge|xs': { kind: 'layered', base: 'logos/ai/parts/xs-light-purple-badge-base.svg', overlay: 'logos/ai/parts/xs-light-purple-badge-overlay.svg', overlayBox: AI_XS_OVERLAY, width: 24, height: 18 },
  'ai|texture|horizontal|s': { kind: 'raster', src: 'logos/ai/s-texture-horizontal.png' },
  'ai|texture|badge|s': { kind: 'raster', src: 'logos/ai/s-texture-badge.png' },
  'ai|texture|badge|xs': { kind: 'raster', src: 'logos/ai/xs-texture-badge.png' },
};

/**
 * Logo — the product brand marks (Figma "Logos" section, node 3736:1771):
 * xilo (node 364:1854), qms (node 3736:806), ai (node 2028:12958), each in
 * a `color` × `type` grid (`ai` adds a `size` axis).
 *
 * Every flat color (`white`/`black`/`purple`/`light-purple`) renders from
 * Figma's own real vector SVG exports — either a single already-flattened
 * SVG (badge shape + wordmark baked into one file by Figma) or two real
 * vectors composed via flexbox (`horizontal`/`vertical`: mark + label) or
 * absolute positioning (`badge`: base + wordmark overlay at a Figma-exact
 * inset). This was a deliberate fix: an earlier version rendered every
 * color — including flat ones — as a flattened PNG (`get_screenshot`) for
 * uniformity, but at Figma's native size (as small as 24×18) that raster
 * export both looked soft when displayed at any real-world size AND
 * carried a faint rectangular haze artifact around the glyph (reproduced
 * even with `contentsOnly: true`, and even on `purple` — a flat color with
 * no gradient/blend layers in Figma's own source — confirming it's a
 * rendering artifact of the tiny raster export, not a real design
 * element). Real vectors fix both: infinitely crisp, and clean edges.
 *
 * `texture` is the one color that stays a flattened raster export: it's a
 * procedural conic/mesh-gradient effect built from dozens of individually
 * rotated, skewed, and masked gradient layers per glyph in Figma's own
 * source — reconstructing that by hand across every brand/type/size
 * combination would be extremely fragile and would drift from the source.
 *
 * Not every (brand, type, color, size) combination exists — see the
 * `VARIANTS` map above, or each brand's section in the MDX docs.
 */
@Component({
  selector: 'app-logo',
  templateUrl: './logo.html',
})
export class Logo {
  /** Product brand. */
  readonly brand = input<LogoBrand>('xilo');
  /** Layout. `vertical` only exists for `xilo`; `qms`/`ai` fall back to their own valid set. */
  readonly type = input<LogoType>('badge');
  /** Fill color/treatment. `light-purple` only exists for `qms`/`ai` badges. */
  readonly color = input<LogoColor>('black');
  /** Only meaningful for `brand="ai"` — ignored for `xilo`/`qms`. */
  readonly size = input<LogoSize>('s');

  protected readonly alt = computed(() => `${this.brand()} logo`);

  protected readonly variant = computed<LogoVariant | undefined>(() => {
    const brand = this.brand();
    const key = brand === 'ai' ? `ai|${this.color()}|${this.type()}|${this.size()}` : `${brand}|${this.color()}|${this.type()}`;
    return VARIANTS[key];
  });
}
