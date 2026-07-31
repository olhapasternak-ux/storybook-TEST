import { Component, computed, input, model } from '@angular/core';

let uid = 0;

/**
 * SearchInput — a text field with a fixed leading search icon and an
 * optional clear ("×") button. Mirrors the Figma "Search" component
 * (node 7644:19330): states Default/Hover/Focus/"State4" (Figma's own
 * label for the filled+clearable state). Figma defines a single size —
 * its 32px height and 10px/4px padding match Control's own `medium` size
 * exactly, so the container reuses those tokens, but this isn't a reused
 * `<app-control>` instance: Control's `prefixIcon` only renders a generic
 * placeholder square, while Search always shows the real search glyph
 * (`ic/outline/search`, pulled 1:1 from Figma's SVG export) — a fixed
 * icon, not a swappable slot.
 *
 * The clear button reuses the same `ic/outline/x-close-small` glyph as
 * Control's own clear button (confirmed identical path data from Figma's
 * per-instance export), shown once there's a value, same behavior as
 * Control's `clearable`.
 *
 * Wraps a real native `<input type="search">` — Hover/Focus are real CSS
 * interaction states, not a static mockup. All visuals use @theme tokens
 * via Tailwind utility classes.
 *
 * `bordered` (default true) toggles the field's own boxed chrome
 * (border/shadow/background). Set to `false` when an ancestor container
 * already provides that chrome and shows its own focus treatment instead
 * (e.g. SelectList's header) — added for that reuse case, not from Figma.
 *
 * `wrapperClasses` is a computed class STRING (not static Tailwind classes)
 * because `disabled` here is a plain CSS marker on the wrapping `<div>`
 * (not a real `:disabled` pseudo-class — only the inner `<input>` is
 * really disabled), so `hover:`/`focus-within:` would otherwise still
 * fire on a "disabled" wrapper if the mouse rests over it. Branching in
 * TS guarantees only one background/border value is ever emitted.
 */
@Component({
  selector: 'app-search-input',
  templateUrl: './search-input.html',
})
export class SearchInput {
  /** Field value. Two-way bindable via [(value)]. */
  readonly value = model('');
  /** Placeholder text (Figma demos "Search"). */
  readonly placeholder = input('Search');
  /** Disables the field. */
  readonly disabled = input(false);
  /** Show a clear button once there's a value (Figma "State4"). */
  readonly clearable = input(true);
  /** Show the field's own border/shadow/background. Set false when a parent container provides its own chrome. */
  readonly bordered = input(true);

  protected readonly inputId = `search-input-${uid++}`;

  protected readonly wrapperClasses = computed(() => {
    const base = 'search-input inline-flex items-center gap-1 w-full box-border py-1 px-[10px] rounded-default border transition-colors duration-[120ms]';
    if (!this.bordered()) {
      return `${base} border-transparent bg-transparent shadow-none`;
    }
    if (this.disabled()) {
      return `${base} border-border-level-1 bg-surface-level-1 shadow-button cursor-not-allowed`;
    }
    return `${base} border-border-transparent-level-1 bg-action-outline shadow-button hover:border-border-level-1 focus-within:border-border-primary focus-within:bg-action-outline-disabled hover:focus-within:border-border-primary`;
  });

  protected onInput(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }

  protected clear(): void {
    this.value.set('');
  }
}
