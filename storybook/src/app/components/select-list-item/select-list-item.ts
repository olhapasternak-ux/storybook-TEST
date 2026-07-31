import { Component, computed, input, model } from '@angular/core';
import { Checkbox } from '../checkbox/checkbox';

/**
 * SelectListItem — a single option row for select/dropdown/listbox menus.
 * Mirrors the Figma "select-list-item / base" component (node 294:2138):
 * properties leftIcon (default true), rightIcon (default false), multiSelect
 * (default false), secondaryText (off/on), and state (Default/Hover/Current/
 * Disabled). All four booleans are implemented — `leftIcon`, `rightIcon`,
 * `multiSelect`, and `secondaryText` (Figma's on/off variant, exposed here
 * as a boolean).
 *
 * `multiSelect`'s checkbox reuses this project's own real <app-checkbox>
 * (bound to `selected`), not Figma's own static placeholder square — Figma
 * never shows a checked-state variant for it in this component (always the
 * same grey box), so implementing it as a real, functional checkbox is a
 * deliberate upgrade, not a guess; same reasoning as reusing real Chip/Tag
 * elsewhere instead of static exports.
 *
 * `current` (Figma "state=current") is a separate, persistent highlight —
 * the single-select "this is the active/chosen row" background tint —
 * independent of `multiSelect`'s own checked state, matching Figma (both
 * can be true at once: a highlighted row in a multi-select list).
 *
 * Renders as `role="option"` (not a native `<button>`) so the multiSelect
 * checkbox — a real interactive `<label>/<input>` — never ends up nested
 * inside an interactive ancestor. Hover is a real CSS pseudo-state;
 * disabled/current/selected are persistent props. All visuals use @theme
 * tokens via Tailwind utility classes.
 *
 * `rowClasses` is computed rather than static Tailwind classes so `hover`
 * only ever applies when the row is actually enabled — `disabled` here is
 * a plain marker (this is a `<div role="option">`, not a real `:disabled`
 * pseudo-class target), so a static `hover:` utility would otherwise still
 * fire on a "disabled" row under the mouse. Figma-confirmed quirk,
 * preserved on purpose: hover's 5% black tint wins over `current`'s purple
 * tint on a row that's both (real CSS specificity — `:hover` beats a plain
 * class) — both classes are emitted together rather than picking one.
 */
@Component({
  selector: 'app-select-list-item',
  imports: [Checkbox],
  templateUrl: './select-list-item.html',
})
export class SelectListItem {
  /** Show the leading icon slot (Figma "leftIcon"). */
  readonly leftIcon = input(true);
  /** Show the trailing chevron (Figma "rightIcon") — typically a submenu indicator. */
  readonly rightIcon = input(false);
  /** Show the leading checkbox for multi-select lists (Figma "multiSelect"). */
  readonly multiSelect = input(false);
  /** Checked state, when `multiSelect` is shown. Two-way bindable via [(selected)]. */
  readonly selected = model(false);
  /** Show a second line of supporting text below the label (Figma "secondaryText"). */
  readonly secondaryText = input(false);
  /** Supporting text content, when `secondaryText` is true. */
  readonly secondaryCaption = input('Supporting text');
  /** Persistent highlight for the current/active row (Figma "state=current") — independent of `selected`. */
  readonly current = input(false);
  /** Disables the row (Figma "state=Disabled"). */
  readonly disabled = input(false);

  protected readonly rowClasses = computed(() => {
    const disabled = this.disabled();
    const parts = [
      'select-list-item flex items-center w-full box-border p-1 rounded-default transition-colors duration-[120ms] focus-visible:outline-none focus-visible:shadow-focus',
    ];
    if (disabled) {
      parts.push('text-text-disabled cursor-not-allowed');
    } else {
      parts.push('text-text cursor-pointer hover:bg-action-transparent');
      if (this.current()) parts.push('bg-surface-primary-level-1');
    }
    return parts.join(' ');
  });

  protected onClick(): void {
    if (this.disabled()) return;
    if (this.multiSelect()) this.selected.update((value) => !value);
  }

  protected onCheckboxClick(event: Event): void {
    event.stopPropagation();
  }
}
