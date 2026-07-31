import { Component, computed, input } from '@angular/core';

export type TagStatus = 'blue' | 'purple' | 'yellow' | 'green' | 'red' | 'gray' | 'light-gray' | 'white';
export type TagType = 'weak' | 'solid';
export type TagSize = 'default' | 'small';

const WEAK: Record<TagStatus, string> = {
  blue: 'bg-surface-accent-level-1 text-text-accent border-border-transparent',
  purple: 'bg-surface-primary-level-2 text-text-link border-border-transparent',
  yellow: 'bg-surface-warning-level-1 text-text-warning border-border-transparent',
  green: 'bg-surface-success-level-1 text-text-success border-border-transparent',
  red: 'bg-surface-error-level-1 text-text-error border-border-transparent',
  gray: 'bg-surface-level-3 text-text-secondary border-border-transparent',
  'light-gray': 'bg-surface-level-1 text-text border-border-transparent',
  white: 'bg-surface text-text border-border-transparent-level-1',
};

// Figma-confirmed gap, not guessed: `white` has NO Solid variant in Figma
// at all — only Weak, so it's absent here on purpose (see tag.ts doc).
const SOLID: Partial<Record<TagStatus, string>> = {
  blue: 'bg-action-accent text-text-white border-border-transparent-level-1',
  purple: 'bg-action-primary text-text-white border-border-transparent-level-1',
  yellow: 'bg-action-warning-hover text-text-white border-border-transparent-level-1',   // Figma: Solid uses the "hover" shade, not "default"
  green: 'bg-action-success text-text-white border-border-transparent-level-1',
  red: 'bg-action-error text-text-white border-border-transparent-level-1',
  gray: 'bg-action-secondary-hover text-text-white border-border-transparent-level-1',   // Figma: Solid uses the "hover" shade
  'light-gray': 'bg-action-secondary-disabled text-text-white border-border-transparent-level-1',   // Figma: Solid uses the "disabled" shade
};

/**
 * Tag — reusable design-system status/label chip. Mirrors the Figma "Tag"
 * component (node 726:9268): properties status, type (Weak/Solid), size
 * (Default/small), icon, dropdown. Figma also defines an "ai" status
 * (gradient text, gold border, Weak-only) — dropped here per team decision,
 * not implemented.
 *
 * Requesting `type="solid"` on `status="white"` falls back to Weak's
 * visuals (no entry in `SOLID`); it is not fabricated.
 *
 * The icon is the same filled status dot at both sizes (Figma actually
 * swaps to a different outline glyph at size=small — unified here per
 * team decision for visual consistency, not a Figma-fidelity gap).
 *
 * Static indicator — no interactive states (hover/focus/disabled), matching
 * Figma (a Tag is a label, not a control). All visuals use @theme tokens
 * via Tailwind utility classes.
 */
@Component({
  selector: 'app-tag',
  templateUrl: './tag.html',
})
export class Tag {
  /** Semantic color (Figma "status"). */
  readonly status = input<TagStatus>('blue');
  /** Weak = tinted background; Solid = filled background + white text (Figma "type"). No Solid exists for `white`. */
  readonly type = input<TagType>('weak');
  /** Figma "size". */
  readonly size = input<TagSize>('default');
  /** Show the leading status dot (Figma "icon") — same dot at both sizes. */
  readonly icon = input(true);
  /** Show the trailing dropdown chevron (Figma "dropdown"). */
  readonly dropdown = input(false);

  protected readonly classes = computed(() => {
    const isSolid = this.type() === 'solid';
    const status = this.status();
    const variant = (isSolid && SOLID[status]) || WEAK[status];
    // Side padding is reduced (4px) on whichever side carries an adornment —
    // the leading dot (icon) on the left, the chevron (dropdown) on the
    // right — to balance its visual weight; a bare side gets symmetric 8px
    // so the label reads centred. Small stays 4px both sides.
    const size = this.size() === 'small'
      ? 'h-5 px-1 rounded-sm'
      : `py-0.5 ${this.icon() ? 'pl-1' : 'pl-2'} ${this.dropdown() ? 'pr-1' : 'pr-2'} rounded-default`;
    return `tag inline-flex items-center justify-center gap-0.5 border ${size} ${variant}`;
  });
}
