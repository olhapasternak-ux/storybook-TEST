import { Component, computed, input } from '@angular/core';

export type ButtonSize = 'default' | 'medium' | 'small';
export type ButtonVariant = 'filled' | 'outline' | 'transparent';

// Border is drawn as an INSET box-shadow (via the `--btn-border` custom
// property), never a real `border`, so it never adds to the button's
// height — same technique as the original button.css. Every branch is a
// complete, mutually-exclusive string (no plain utility ever competes with
// another plain utility for the same property); real `hover:`/`active:`/
// `focus-visible:`/`disabled:` variants are safe to stack because this is
// a real native `<button>` — their higher CSS specificity reliably wins.
const VARIANTS: Record<string, string> = {
  'filled|false':
    'bg-action-primary text-text-white [--btn-border:var(--color-border-transparent-level-1)] shadow-[var(--shadow-button),inset_0_0_0_1px_var(--btn-border)] ' +
    'hover:enabled:bg-action-primary-hover ' +
    'active:enabled:bg-action-primary-press active:enabled:[--btn-border:var(--color-border-transparent-level-2)] ' +
    'focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none ' +
    'disabled:bg-action-primary-disabled disabled:[--btn-border:var(--color-border-transparent)]',
  'filled|true':
    // Figma: pressed keeps error/default bg, only the border darkens.
    'bg-action-error text-text-white [--btn-border:var(--color-border-transparent-level-1)] shadow-[var(--shadow-button),inset_0_0_0_1px_var(--btn-border)] ' +
    'hover:enabled:bg-action-error-hover ' +
    'active:enabled:bg-action-error active:enabled:[--btn-border:var(--color-border-transparent-level-2)] ' +
    'focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none ' +
    'disabled:bg-action-error-disabled disabled:[--btn-border:var(--color-border-transparent)]',
  'outline|false':
    'bg-action-outline text-text [--btn-border:var(--color-border-transparent-level-1)] shadow-[var(--shadow-button),inset_0_0_0_1px_var(--btn-border)] ' +
    'hover:enabled:bg-action-outline-hover ' +
    'active:enabled:bg-action-transparent-hover active:enabled:[--btn-border:var(--color-border-level-1)] ' +
    'focus-visible:enabled:bg-action-outline focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none ' +
    'disabled:bg-action-outline-disabled disabled:[--btn-border:var(--color-border-transparent)] disabled:text-text-disabled',
  'outline|true':
    'bg-action-outline text-text-error [--btn-border:var(--color-border-transparent-level-1)] shadow-[var(--shadow-button),inset_0_0_0_1px_var(--btn-border)] ' +
    'hover:enabled:bg-action-outline-hover hover:enabled:text-text-error-hover ' +
    'active:enabled:bg-action-transparent-hover active:enabled:[--btn-border:var(--color-border-level-1)] ' +
    'focus-visible:enabled:bg-action-outline focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none ' +
    'disabled:bg-action-outline-disabled disabled:[--btn-border:var(--color-border-transparent)] disabled:text-text-error-disabled',
  'transparent|false':
    'bg-transparent shadow-none text-text ' +
    'hover:enabled:bg-action-transparent ' +
    'active:enabled:bg-action-transparent-hover ' +
    'focus-visible:enabled:bg-surface focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none ' +
    'disabled:bg-transparent disabled:text-text-disabled',
  'transparent|true':
    // Figma-confirmed quirk: destructive's Hover uses the 10% shade
    // (transparent's own Pressed level), one step darker than
    // non-destructive Hover's 5%.
    'bg-transparent shadow-none text-text-error ' +
    'hover:enabled:bg-action-transparent-hover hover:enabled:text-text-error-hover ' +
    'active:enabled:bg-action-transparent-hover ' +
    'focus-visible:enabled:bg-surface focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none ' +
    'disabled:bg-transparent disabled:text-text-error-disabled',
};

/**
 * Button — reusable design-system button.
 * Mirrors the Figma "button / filled" (node 6:636), "button / outline"
 * (node 19:494), and "button / transparent" (node 37:339) components,
 * unified via the `variant` prop. Properties: variant, size ([40] default /
 * [32] medium / [24] inline), Destructive, and state (default/hover/
 * pressed/focus/disabled). Interaction states are CSS pseudo-states;
 * variant / size / destructive / disabled are props. All visuals use
 * @theme tokens via Tailwind utility classes.
 *
 * `size`'s third value is called `small` here, not Figma's own `inline` —
 * renamed for consistency with every other sized component in this system
 * (Tag/SegmentedControl/InputHelperText all call their smallest tier
 * `small`/`sm`/`S`). Figma's "inline" name doesn't reflect a distinct
 * layout behavior — the 24px variant is visually just a smaller pill
 * button, confirmed against the Figma reference screenshot, not a glyph
 * meant to sit flush inside a text run. The underlying `--text-button-inline`
 * *token* keeps Figma's own name (it's a shared typography token, not part
 * of this prop's public API).
 *
 * Note: Figma has no Focus or Pressed variant for Destructive=True on any
 * of the three variants. A visible focus ring is an accessibility
 * requirement, so the standard `--shadow-focus` ring is applied to
 * destructive too.
 */
@Component({
  selector: 'app-button',
  templateUrl: './button.html',
})
export class Button {
  /** Visual style (Figma "button / filled" vs "button / outline" vs "button / transparent"). */
  readonly variant = input<ButtonVariant>('filled');
  /** Size (Figma "size"). */
  readonly size = input<ButtonSize>('default');
  /** Destructive (error) styling. */
  readonly destructive = input(false);
  /** Disables the button. */
  readonly disabled = input(false);
  /** Show the leading icon (Figma "leftIcon"). */
  readonly leftIcon = input(false);
  /** Show the trailing icon (Figma "rightIcon"). */
  readonly rightIcon = input(false);
  /** Native button type. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');

  protected readonly classes = computed(() => {
    const size = this.size();
    const sizePart = size === 'medium' ? 'p-1 rounded-default' : size === 'small' ? 'p-0.5 rounded-sm' : 'p-2 rounded-default';
    const variantPart = VARIANTS[`${this.variant()}|${this.destructive()}`];
    return `btn inline-flex items-center justify-center gap-0.5 transition-[background-color,box-shadow] duration-[120ms] cursor-pointer disabled:cursor-not-allowed ${sizePart} ${variantPart}`;
  });

  protected readonly labelClasses = computed(() => {
    // Label carries its OWN horizontal padding on top of the container's —
    // 6px at default/small, 4px at medium (matches the original .btn__label
    // padding-inline, dropped by mistake in the first Tailwind pass).
    const px = this.size() === 'medium' ? 'px-1' : 'px-1.5';
    const text = this.size() === 'small' ? 'text-button-inline' : 'text-button';
    return `capitalize whitespace-nowrap ${px} ${text}`;
  });

  protected readonly iconClasses = computed(() => {
    const dim = this.size() === 'medium' ? 'w-5 h-5' : this.size() === 'small' ? 'w-4 h-4' : 'w-6 h-6';
    return `inline-flex items-center justify-center text-inherit ${dim}`;
  });

  protected readonly iconPhClasses = computed(() =>
    this.size() === 'small' ? 'w-[66.67%] h-[66.67%] border border-current rounded-xs' : 'w-[66.67%] h-[66.67%] border-[1.5px] border-current rounded-xs'
  );
}
