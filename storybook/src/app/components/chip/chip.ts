import { Component, computed, input, output } from '@angular/core';

export type ChipSize = 'md' | 'lg' | 'xl';
export type ChipType = 'outline' | 'filled';

/**
 * Chip — reusable design-system selectable/dismissable pill. Mirrors the
 * Figma "Chip" component (node 680:7993): properties size (md/lg/xl),
 * variants (Default/Dismissable), state (Default/Hover/Focused/Disabled),
 * type (Outline/Filed — Figma's own spelling; renamed to `filled` here).
 * The dismiss (×) glyph reuses Figma's separate "Chip x close" component
 * (node 680:8346), which has its own independent Default/Hover/Focused
 * states — confirmed via per-instance Figma code, not guessed.
 *
 * Rendered as two sibling native `<button>`s (body + close) inside a
 * wrapping `<span>` that owns the shared pill chrome (background, border,
 * radius) — never nested buttons. Body hover/focus reach the wrapper via
 * Tailwind's `has-[...]` variant (compiles to the same real `:has()` the
 * original CSS used); the close button's own hover/focus are independent,
 * matching Figma where the two states are defined separately. Hover/Focus/
 * Disabled are real CSS/native states; `dismissible` and `disabled` are
 * persistent props (same reasoning as Checkbox's `checked`).
 *
 * Figma-confirmed quirk, not normalized away: `type="filled"` shows a 1px
 * border ONLY in its Hover state (Default/Focused/Disabled stay borderless),
 * alongside a darker fill (`surface-level-2`) and `shadow-button` — Figma's
 * source had the border with no fill/shadow change (an authoring bug, fixed
 * directly in the library); this mirrors the corrected component. Always
 * uses `--radius-default` (8px) regardless of size — confirmed from
 * per-instance Figma code at each state's own node id.
 *
 * The optional leading `icon` square (Figma "chip input + label") is
 * purely decorative here — Figma defines no checked/unchecked sub-state
 * for it, so no interactive checkbox behavior is implemented.
 *
 * All visuals use @theme tokens via Tailwind utility classes.
 * `wrapperClasses` is computed (not static classes) because `type`/`size`/
 * `disabled` are mutually-exclusive groups, not additive toggles — each
 * branch returns one complete, non-conflicting class string.
 */
@Component({
  selector: 'app-chip',
  templateUrl: './chip.html',
})
export class Chip {
  /** Figma "size". */
  readonly size = input<ChipSize>('md');
  /** Outline (bordered, white) or Filled (grey fill, Figma "Filed") (Figma "type"). */
  readonly type = input<ChipType>('outline');
  /** Shows the trailing remove (×) button (Figma "variants=Dismissable"). */
  readonly dismissible = input(false);
  /** Disables both the body and close buttons (Figma "state=Disabled"). */
  readonly disabled = input(false);
  /** Show the leading decorative placeholder square (Figma "chip input + label"). */
  readonly icon = input(false);

  /** Fires when the close (×) button is activated. Not a native DOM event, so it needs its own output (unlike the body, whose native click already bubbles off the host per this repo's convention — see SegmentedControl). */
  readonly dismissed = output<void>();

  protected readonly wrapperClasses = computed(() => {
    const filled = this.type() === 'filled';
    const size = this.size();
    // Fixed heights per Figma size tokens (border-box, so the 1px border is
    // included, not added): md=24, lg=29, xl=36. `items-center` centres the
    // content, so the height is deterministic regardless of dismiss/icon.
    const height = size === 'md' ? 'h-6' : size === 'lg' ? 'h-[29px]' : 'h-9';
    const radius = filled ? 'rounded-default' : size === 'md' ? 'rounded-[12px]' : 'rounded-lg';
    const base = `chip box-border inline-flex items-center gap-1 px-2 ${height} ${radius} border transition-colors duration-[120ms]`;

    if (this.disabled()) {
      return filled ? `${base} border-transparent bg-surface-level-1` : `${base} border-border-level-1 bg-surface`;
    }
    if (filled) {
      return `${base} border-transparent bg-surface-level-1 has-[.chip-body:hover]:border-border-level-1 has-[.chip-body:hover]:bg-surface-level-2 has-[.chip-body:hover]:shadow-button has-[.chip-body:focus-visible]:border-transparent has-[.chip-body:focus-visible]:shadow-focus`;
    }
    return `${base} border-border-level-1 bg-surface has-[.chip-body:hover]:bg-surface-level-1 has-[.chip-body:hover]:shadow-button has-[.chip-body:focus-visible]:border-transparent has-[.chip-body:focus-visible]:bg-surface-level-1 has-[.chip-body:focus-visible]:shadow-focus`;
  });

  protected readonly labelClasses = computed(() =>
    this.size() === 'md' ? 'text-body-sm-medium whitespace-nowrap' : 'text-body-md-medium whitespace-nowrap'
  );

  protected readonly closeButtonClasses = computed(() => {
    const dim = this.size() === 'md' ? 'w-4 h-4' : this.size() === 'lg' ? 'w-5 h-5' : 'w-6 h-6';
    return `chip-close inline-flex items-center justify-center p-0 border border-transparent rounded-full bg-transparent cursor-pointer text-text disabled:cursor-not-allowed disabled:text-text-disabled enabled:hover:bg-surface-level-3 enabled:focus-visible:outline-none enabled:focus-visible:border-border-primary ${dim}`;
  });

  protected readonly closeIconClasses = computed(() => (this.size() === 'md' ? 'w-3 h-3' : this.size() === 'lg' ? 'w-[14px] h-[14px]' : 'w-4 h-4'));

  protected onCloseClick(event: Event): void {
    event.stopPropagation();
    this.dismissed.emit();
  }
}
