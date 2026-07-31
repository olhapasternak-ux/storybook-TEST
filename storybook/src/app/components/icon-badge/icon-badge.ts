import { Component, computed, input } from '@angular/core';

export type IconBadgeType = 'primary' | 'secondary' | 'tertiary' | 'error-solid' | 'error-soft';
export type IconBadgeSize = 'content' | 'dot';

const PILL: Record<IconBadgeType, string> = {
  primary: 'bg-action-primary text-text-white',
  secondary: 'bg-surface-level-3 text-text-secondary',
  tertiary: 'bg-text-secondary text-text-white',
  'error-solid': 'bg-action-error text-text-white',
  'error-soft': 'bg-surface-error-level-1 text-text-secondary',
};

// Figma quirk, confirmed not guessed: the tertiary DOT reuses the PRIMARY
// purple (plus a 10% border ring) rather than the grey used by the
// tertiary content pill. Preserved as observed.
const DOT: Record<IconBadgeType, string> = {
  primary: 'bg-action-primary',
  secondary: 'bg-action-transparent-hover',
  tertiary: 'bg-action-primary shadow-[0_0_0_1px_var(--color-border-transparent-level-1)]',
  'error-solid': 'bg-action-error',
  'error-soft': 'bg-action-error-disabled',
};

/**
 * IconBadge — reusable design-system badge, meant to sit on/near an icon.
 * Mirrors the Figma "icon / badge" component (node 198:256): properties
 * type (primary/secondary/tertiary/error solid/error soft) and size
 * (content/dot). No interactive states — this is a static indicator.
 * All visuals use @theme tokens via Tailwind utility classes.
 *
 * `disabled` is an addition beyond the standalone Figma component: it's
 * needed to reproduce the disabled counter inside the "Tab" component
 * (node 427:3691), which keeps the secondary/tertiary background but
 * forces the label to `text/base/disabled` (#9fa2ab) instead of the
 * type's normal text color — confirmed from Tab's per-instance Figma code.
 */
@Component({
  selector: 'app-icon-badge',
  templateUrl: './icon-badge.html',
})
export class IconBadge {
  /** Visual style (Figma "type"). */
  readonly type = input<IconBadgeType>('primary');
  /** content = shows the label/count pill; dot = plain indicator dot (Figma "size"). */
  readonly size = input<IconBadgeSize>('content');
  /** Forces disabled text color, keeping the type's background. Not part of the standalone Figma component — added for the Tab component's disabled counter. */
  readonly disabled = input(false);

  protected readonly containerClasses = computed(() =>
    this.size() === 'dot' ? 'inline-flex items-center justify-center' : 'inline-flex items-center justify-center h-6 px-1'
  );

  protected readonly pillClasses = computed(() => {
    const base = 'inline-flex items-center justify-center min-w-4 h-4 px-0.5 rounded-xs text-[12px] font-medium leading-none text-center capitalize whitespace-nowrap';
    const variant = PILL[this.type()];
    if (this.disabled()) {
      // Keep the type's own background, but only ever emit ONE text-color
      // utility (never both the type's and the disabled one at once) — two
      // competing plain `text-*` utilities would leave the winner to
      // Tailwind's internal registration order instead of this component.
      const bgOnly = variant.replace(/\btext-\S+/g, '').trim();
      return `${base} ${bgOnly} text-text-disabled`;
    }
    return `${base} ${variant}`;
  });

  protected readonly dotClasses = computed(() => `block w-2 h-2 rounded-lg ${DOT[this.type()]}`);
}
