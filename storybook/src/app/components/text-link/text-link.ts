import { Component, computed, input } from '@angular/core';

export type TextLinkSize = 'small' | 'medium';
export type TextLinkColor = 'primary' | 'black';

/**
 * TextLink — reusable design-system inline link.
 * Mirrors the Figma "Text Link" component (node 7260:1648): properties
 * Size (Small/Medium), Color (Primary/Black), State (Default/Hover/Focused/
 * Active/Disabled), iconStart, iconEnd. Interaction states are CSS
 * pseudo-states; size / color / disabled / icon slots are props.
 * All visuals use @theme tokens via Tailwind utility classes.
 *
 * `disabled` disables interaction via `pointer-events-none` (plus
 * `tabindex="-1"` in the template) rather than a `:not(.disabled)` guard on
 * every hover/active/focus rule — since a disabled `<a>` then genuinely
 * can't be hovered, clicked, or keyboard-focused, the pseudo-classes never
 * fire in the first place.
 */
@Component({
  selector: 'app-text-link',
  templateUrl: './text-link.html',
})
export class TextLink {
  /** Size (Figma "Size"). */
  readonly size = input<TextLinkSize>('small');
  /** Color (Figma "Color"). */
  readonly color = input<TextLinkColor>('primary');
  /** Show the leading icon (Figma "iconStart"). */
  readonly iconStart = input(false);
  /** Show the trailing icon (Figma "iconEnd"). */
  readonly iconEnd = input(false);
  /** Disables interaction (Figma "State=Disabled"). */
  readonly disabled = input(false);
  /** Link target. */
  readonly href = input('#');

  protected readonly classes = computed(() => {
    const disabled = this.disabled();
    const isBlack = this.color() === 'black';
    const size = this.size() === 'medium' ? 'text-body-md-medium' : 'text-body-sm-medium';

    let color: string;
    if (disabled) {
      color = `pointer-events-none ${isBlack ? 'text-action-secondary-disabled' : 'text-text-link-disabled'}`;
    } else if (isBlack) {
      color = 'text-action-secondary hover:text-action-secondary-hover active:text-action-secondary';
    } else {
      color = 'text-text-link hover:text-text-link-hover active:text-text-link-hover';
    }

    // Figma anomaly: Small + Primary + Focused is the one cell (of 20) using
    // Inter Regular/400 instead of Medium/500 — every other state/size/color
    // combination is Medium. Preserved as observed, not silently "fixed".
    const anomaly = !disabled && !isBlack && this.size() === 'small' ? 'focus-visible:font-normal' : '';

    return [
      'text-link inline-flex items-center justify-center gap-1 underline [text-decoration-skip-ink:auto] cursor-pointer rounded-xs',
      'focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_var(--color-surface),0_0_0_4px_var(--color-action-primary-disabled)]',
      size,
      color,
      anomaly,
    ].filter(Boolean).join(' ');
  });

  protected onClick(event: Event): void {
    if (this.disabled()) {
      event.preventDefault();
    }
  }
}
