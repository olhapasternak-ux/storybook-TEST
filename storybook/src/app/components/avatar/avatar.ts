import { Component, computed, input } from '@angular/core';
import { IconBadge } from '../icon-badge/icon-badge';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type AvatarVariant = 'image' | 'initials' | 'placeholder';
export type AvatarShape = 'round' | 'square';

// Per-property, mutually-exclusive class strings — same reasoning as
// StepHeader/IconBadge (see CLAUDE.md): never let two plain utilities fight
// over one property; each map returns one complete string per key.

/** Avatar box size (Figma "Size"): xs 24 / sm 32 / md 40 / lg 48 / xl 56 / 2xl 64. */
const SIZE: Record<AvatarSize, string> = {
  xs: 'size-6',
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
  xl: 'size-14',
  '2xl': 'size-16',
};

/**
 * Square-shape corner radius per size (Figma `border/radius` small 4 / default 8
 * / medium 12). 4px has no project radius token (scale is 2/6/8/12/16) — kept
 * as the exact Figma value. Round shape always uses `rounded-full`.
 */
const SQUARE_RADIUS: Record<AvatarSize, string> = {
  xs: 'rounded-[4px]',
  sm: 'rounded-[4px]',
  md: 'rounded-default',
  lg: 'rounded-default',
  xl: 'rounded-md',
  '2xl': 'rounded-md',
};

/** Initials typography per size (Figma text styles). Colour is always text-disabled. */
const INITIALS_TEXT: Record<AvatarSize, string> = {
  xs: 'text-caption-medium',
  sm: 'text-body-md-medium',
  md: 'text-body-md-medium',
  lg: 'text-body-lg-medium',
  xl: 'text-body-lg-medium',
  '2xl': 'text-h3',
};

/** Placeholder icon box per size (Figma: xs 18 / sm–xl 24 / 2xl 32). */
const ICON_SIZE: Record<AvatarSize, string> = {
  xs: 'size-[18px]',
  sm: 'size-6',
  md: 'size-6',
  lg: 'size-6',
  xl: 'size-6',
  '2xl': 'size-8',
};

/**
 * Avatar — a user/entity avatar. Mirrors the Figma "Avatar" component set
 * (node 2862:11065): Size (xs → 2xl) × Variant (image / initials / placeholder)
 * × Shape (round `⚫️` / square `⬛️`), plus the single boolean `showBadge`.
 *
 * - **image** — a photo filling the box (grey `border-level-1` ring), clipped
 *   to the shape.
 * - **initials** — up to two letters on a `surface-level-2` fill, sized per the
 *   Figma type scale and always upper-cased.
 * - **placeholder** — the real `ic/outline/upload-picture` glyph (paths copied
 *   1:1 from Figma) on a `surface-level-2` fill.
 *
 * `showBadge` overlays a presence dot in the bottom-right corner. It reuses the
 * existing {@link IconBadge} (`size="dot"`, `type="primary"`) wrapped in a 1px
 * white ring so it reads against a photo — the badge is not re-implemented here.
 * All visuals use `@theme` tokens via Tailwind utilities.
 */
@Component({
  selector: 'app-avatar',
  imports: [IconBadge],
  templateUrl: './avatar.html',
})
export class Avatar {
  /** Box size (Figma "Size"). */
  readonly size = input<AvatarSize>('md');
  /** Content type (Figma "Variant"). */
  readonly variant = input<AvatarVariant>('image');
  /** Round (`⚫️`) or square (`⬛️`) (Figma "Shape"). */
  readonly shape = input<AvatarShape>('round');
  /** Show the presence dot in the bottom-right corner (Figma "showBadge"). */
  readonly showBadge = input(false);
  /** Image URL (used when `variant="image"`). */
  readonly src = input<string>();
  /** Image alt text (used when `variant="image"`). */
  readonly alt = input('');
  /** Initials to render (used when `variant="initials"`) — upper-cased in the UI. */
  readonly initials = input('AB');

  /** Shared corner radius — round is always fully round; square scales per size. */
  protected readonly radius = computed(() =>
    this.shape() === 'round' ? 'rounded-full' : SQUARE_RADIUS[this.size()],
  );

  protected readonly containerClasses = computed(() => {
    const base = `relative inline-flex flex-col items-center justify-center shrink-0 ${SIZE[this.size()]} ${this.radius()}`;
    // Only the image variant carries the grey ring; initials/placeholder sit on a fill.
    const surface =
      this.variant() === 'image'
        ? 'border border-border-level-1'
        : 'bg-surface-level-2';
    return `${base} ${surface}`;
  });

  protected readonly imageClasses = computed(
    () => `absolute inset-0 size-full object-cover ${this.radius()}`,
  );

  protected readonly textClasses = computed(
    () => `${INITIALS_TEXT[this.size()]} text-text-disabled text-center uppercase whitespace-nowrap`,
  );

  protected readonly iconClasses = computed(
    () => `inline-flex items-center justify-center shrink-0 text-text-disabled ${ICON_SIZE[this.size()]}`,
  );
}
