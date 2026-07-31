import { Component, input } from '@angular/core';

/**
 * NavItem — reusable design-system sidebar navigation row. Mirrors the
 * Figma "nav-item" component (node 355:1140): properties leftIcon, label
 * (visibility), rightIcon, state (Default/Hover/Current). Hover is a real
 * CSS `:hover` interaction state; `current` is a persistent prop (the
 * active/selected page), same reasoning as Tab's `selected`.
 *
 * Figma-confirmed quirk: Hover and Current both flip the left icon + label
 * to `text/base/default` (black) instead of Default's `text/base/secondary`
 * (grey) — but the right icon stays grey in every state. Background is the
 * only thing that tells Hover (10% black, `action/transparent/hover`) apart
 * from Current (5% black, `action/transparent/default`) — confirmed from
 * Figma's own per-instance generated code (node 355:1141/1146/1151), not
 * inferred from `get_variable_defs`'s aggregate token list.
 *
 * `leftIcon`'s content is a generic placeholder square in the standalone
 * Figma component (node 6:606, a plain rectangle — not a swapped-instance
 * extraction bug). Real usage projects an actual glyph via `<* icon>`;
 * the placeholder only shows when nothing is projected, same convention
 * as Tab/Button's own `icon-ph`.
 *
 * Figma's component previews at a fixed 248px width; real sidebar usage
 * stretches to fill its container, so the host defaults to `width: 100%`
 * instead.
 */
@Component({
  selector: 'app-nav-item',
  templateUrl: './nav-item.html',
})
export class NavItem {
  /** Show the leading icon slot (Figma "leftIcon"). Project real icon markup with an `icon` attribute, e.g. `<svg icon>`. */
  readonly leftIcon = input(true);
  /** Show the label text (Figma "label"). */
  readonly showLabel = input(true);
  /** Label text. */
  readonly label = input('Nav item');
  /** Show the trailing icon slot (Figma "rightIcon"). Project real icon markup with a `rightIcon` attribute. */
  readonly rightIcon = input(false);
  /** Persistent active/current-page state (Figma "state=Current"). */
  readonly current = input(false);
}
