import { Component, computed, input, model } from '@angular/core';
import { Spinner, SpinnerSize } from '../spinner/spinner';

export type ControlSize = 'default' | 'medium' | 'small';

let uid = 0;

/**
 * Control — the design-system text input box. Mirrors the Figma "Control"
 * component (node 7628:4731): properties state (Default/Hover/Focus/Error/
 * Disabled), size ([40] default/[32] medium/[24] inline), prefix, image,
 * input, suffix, remove, spinner.
 *
 * Hover/Focus are real CSS interaction states (`:hover`, `:focus-within`)
 * on a real native `<input>` — not faked, unlike Figma's own mockup which
 * draws a static blinking-caret image (see the dropped "InputText" atom).
 * `disabled`/`error` are real props (persistent states, not transient
 * interactions) — same reasoning as Tab's `selected`/`disabled`.
 *
 * The clear ("remove") button renders a real × glyph (Figma
 * "ic/outline/x-close-small") in every state — confirmed against a
 * reference instance (node 8452:55207), which shows the × even in an
 * otherwise-Default-looking control. The variant-set export used for the
 * rest of this component only ever renders that slot as its generic
 * placeholder square (a known extraction gap for swapped icon instances,
 * also hit on Chip's dismiss icon), which is why an earlier pass here
 * mistakenly treated the glyph as Figma-absent in Default.
 *
 * All visuals use @theme tokens via Tailwind utility classes.
 *
 * `size`'s third value is called `small` here, not Figma's own `inline` —
 * renamed for consistency with every other sized component in this system
 * (Tag/SegmentedControl/InputHelperText all call their smallest tier
 * `small`/`sm`/`S`). Figma's "inline" name doesn't reflect a distinct
 * layout behavior here either — same reasoning as Button's own rename.
 *
 * `containerClasses` is computed rather than static Tailwind classes for
 * two reasons: (1) `disabled`/`error` are plain markers on this `<div>`
 * (not real `:disabled` — only the inner `<input>` really is), so a
 * static `hover:`/`focus-within:` utility would otherwise still fire on a
 * "disabled" container under the mouse; (2) `size` swaps padding/radius
 * as a mutually-exclusive group, not an additive toggle. Figma-confirmed
 * quirk, preserved on purpose: Hover/Focus-within are NOT guarded against
 * `error` here either (Figma itself doesn't guard them), so real
 * `:hover`/`:focus-within` naturally outrank the plain `error` class by
 * CSS specificity — same as the original per-property cascade.
 */
@Component({
  selector: 'app-control',
  imports: [Spinner],
  templateUrl: './control.html',
})
export class Control {
  /** Figma "size" ([40] default / [32] medium / [24] "inline", renamed `small` here). */
  readonly size = input<ControlSize>('default');
  /** Disables the control (Figma "state=Disabled"). */
  readonly disabled = input(false);
  /** Error state (Figma "state=Error"). */
  readonly error = input(false);
  /** Show the leading icon slot (Figma "prefix"). Mutually exclusive with `image` in practice. */
  readonly prefixIcon = input(false);
  /** Show the leading avatar/image slot (Figma "image"). Mutually exclusive with `prefixIcon` in practice. */
  readonly image = input(false);
  /** Show the trailing icon slot (Figma "suffix"). */
  readonly suffixIcon = input(false);
  /** Show a clear ("×") button once there's a value (Figma "remove"). */
  readonly clearable = input(false);
  /** Show the trailing loading spinner (Figma "spinner"). */
  readonly loading = input(false);
  /** Placeholder text. */
  readonly placeholder = input('Input');
  /** Field value. Two-way bindable via [(value)]. */
  readonly value = model('');

  protected readonly inputId = `control-${uid++}`;

  /** Closest Spinner size to each Control size — Spinner offers 16/20/24/32/40; `default`(40)→20 and `medium`(32)→16 match Control's own spinner exactly, `small`(24) has no matching 12px Spinner size so it falls back to Spinner's smallest, 16. */
  protected readonly spinnerSize = computed<SpinnerSize>(() => (this.size() === 'default' ? 20 : 16));

  protected readonly containerClasses = computed(() => {
    const size = this.size();
    const sizePart =
      size === 'medium' ? 'py-1 px-[10px] rounded-default' : size === 'small' ? 'py-0.5 px-2 rounded-sm' : 'py-2 px-3 rounded-default';
    const base = `control inline-flex items-center gap-1 w-full box-border shadow-button border transition-colors duration-[120ms] ${sizePart}`;
    if (this.disabled()) {
      return `${base} border-border-level-1 bg-surface-level-1 cursor-not-allowed`;
    }
    const colorPart = this.error() ? 'border-text-error bg-action-outline-disabled' : 'border-border-transparent-level-1 bg-action-outline';
    return `${base} ${colorPart} hover:border-border-level-1 focus-within:border-border-primary focus-within:bg-action-outline-disabled hover:focus-within:border-border-primary`;
  });

  protected readonly iconClasses = computed(() => {
    const dim = this.size() === 'small' ? 'w-4 h-4' : this.size() === 'medium' ? 'w-5 h-5' : 'w-6 h-6';
    return `inline-flex items-center justify-center shrink-0 text-text-secondary ${dim}`;
  });

  protected readonly avatarClasses = computed(() => {
    const dim = this.size() === 'small' ? 'w-4 h-4' : this.size() === 'medium' ? 'w-5 h-5' : 'w-6 h-6';
    return `inline-block shrink-0 rounded-[4px] bg-surface-level-2 ${dim}`;
  });

  protected readonly inputClasses = computed(() => {
    const text = this.size() === 'small' ? 'text-body-sm' : 'text-body-md';
    return `flex-1 min-w-0 border-none outline-none bg-transparent text-text placeholder:text-text-secondary disabled:cursor-not-allowed ${text}`;
  });

  protected clear(): void {
    this.value.set('');
  }
}
