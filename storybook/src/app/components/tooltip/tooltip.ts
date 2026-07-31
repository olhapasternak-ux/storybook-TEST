import { Component, computed, input } from '@angular/core';

/** All 12 supported placements of the tooltip relative to its trigger. */
export type TooltipPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

/**
 * Tooltip — mirrors the Figma "Tooltip" component set, variant "Arrow=None"
 * (node 661:6548). A small dark bubble that surfaces a short hint about the
 * element it is anchored to. This design system uses the **arrow-less**
 * variant only — there is deliberately no pointer/caret triangle.
 *
 * Anatomy (from Figma): a `text/base/white` main line (`body/S/medium`),
 * an optional `text/base/white_secondary` line above it, and an optional
 * trailing `ic/arrows/open-in` icon (its exact vector is inlined, per the
 * repo's real-SVG-icons rule). Background `action/secondary/default`
 * (#040711), `2px` radius (`border/radius/extra small`), `4px`/`8px`
 * padding, and the `Surface/1-Elevation` drop shadow.
 *
 * Behaviour: this component wraps its trigger via content projection and
 * reveals the bubble on hover **and** keyboard focus (`group-hover` +
 * `group-focus-within`) — no JS state needed. Set `visible` to pin it open
 * (used by the docs grids). The bubble is `pointer-events-none` so it never
 * steals hover from the trigger.
 *
 * Placement: `placement` positions the bubble on one of four sides —
 * top / bottom / left / right — each with `-start` / (center) / `-end`
 * alignment, giving the standard 12 anchor points. Which side you pick
 * should depend on where the trigger sits on screen: put the tooltip where
 * there is room so it doesn't clip (a hint near the top edge opens
 * `bottom`, one near the right edge opens `left`, etc.). See tooltip.mdx.
 *
 * All visuals use @theme tokens via Tailwind utility classes. Positioning
 * and visibility are branched in `computed()` (not fought over by static +
 * toggled classes) so each state returns one complete class string.
 */
@Component({
  selector: 'app-tooltip',
  templateUrl: './tooltip.html',
})
export class Tooltip {
  /** Main hint line (Figma "tooltip text"). */
  readonly text = input('');
  /** Optional muted line shown above the main line (Figma "secondary text"). */
  readonly secondaryText = input('');
  /** Show the trailing open-in icon (Figma "ic/arrows/open-in"). */
  readonly icon = input(false);
  /** Which side/alignment the bubble opens on, relative to the trigger. */
  readonly placement = input<TooltipPlacement>('top');
  /** Pin the bubble open regardless of hover/focus (docs + edge-case stories). */
  readonly visible = input(false);

  /** Absolute-position + offset utilities per placement (8px gap to trigger). */
  private readonly positionClasses = computed<string>(() => {
    switch (this.placement()) {
      case 'top':
        return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
      case 'top-start':
        return 'bottom-full left-0 mb-2';
      case 'top-end':
        return 'bottom-full right-0 mb-2';
      case 'bottom':
        return 'top-full left-1/2 -translate-x-1/2 mt-2';
      case 'bottom-start':
        return 'top-full left-0 mt-2';
      case 'bottom-end':
        return 'top-full right-0 mt-2';
      case 'left':
        return 'right-full top-1/2 -translate-y-1/2 mr-2';
      case 'left-start':
        return 'right-full top-0 mr-2';
      case 'left-end':
        return 'right-full bottom-0 mr-2';
      case 'right':
        return 'left-full top-1/2 -translate-y-1/2 ml-2';
      case 'right-start':
        return 'left-full top-0 ml-2';
      case 'right-end':
        return 'left-full bottom-0 ml-2';
    }
  });

  protected readonly bubbleClasses = computed<string>(() => {
    const base =
      'pointer-events-none absolute z-50 box-border flex w-max flex-col items-start justify-center gap-1 px-2 py-1 rounded-xs bg-action-secondary shadow-elevation-1 transition-opacity duration-150';
    const reveal = this.visible()
      ? 'opacity-100 visible'
      : 'invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100';
    return `${base} ${this.positionClasses()} ${reveal}`;
  });
}
