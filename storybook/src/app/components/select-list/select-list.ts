import { Component, computed, input, model, output } from '@angular/core';
import { SearchInput } from '../search-input/search-input';

export type SelectListFooterAction = 'none' | 'add' | 'delete';

/**
 * SelectList — the composed dropdown/menu shell. Mirrors the Figma
 * "select-list / base" component (node 294:2409): an optional search
 * header, a scrollable list of rows, and an optional footer action. Wraps
 * `<app-select-list-item>` rows via content projection (`<ng-content>`)
 * rather than an `items` input, since row content (icons, secondary text,
 * multiSelect) varies per usage.
 *
 * The footer's `add` state matches node 294:2409's own default action
 * ("+ Action"); `delete` mirrors node 7971:13939's real usage — a
 * destructive "Delete Form" action, confirmed via `get_variable_defs` to
 * use `text/error/default` (#cc311a), the same token Button's own
 * `destructive` prop uses. The footer row is drawn locally (not a reused
 * `<app-button>`) so it can be full-width/left-aligned with a real icon —
 * Button's own icon slot only renders a generic placeholder square.
 *
 * The search header reuses `<app-search-input>` with `[bordered]="false"` —
 * SearchInput's own boxed chrome (border/shadow/background) is stripped at
 * rest so it blends into the header row, matching Figma's borderless search
 * row. SearchInput's own focus ring still appears on the field itself when
 * focused; the header's divider stays neutral and doesn't tint with it.
 *
 * `main-list` scrolls past ~8 rows (`max-height`) — Figma's example shows
 * a fixed 5-row list with no defined overflow behavior; AI-defined for
 * real usage with longer lists.
 *
 * Empty state is a first-class input (`emptyMessage`), not consumer-
 * projected content — projected content lives in the CONSUMER's own
 * Angular view-encapsulation scope, so CSS written here could never reach
 * a plain `<div>` the consumer projects in; `emptyMessage` renders inside
 * SelectList's own template instead, so its styling actually applies.
 *
 * All visuals use @theme tokens via Tailwind utility classes.
 * `footerActionClasses` is computed rather than static classes because
 * `add`/`delete` is a mutually-exclusive color scheme (including a
 * different hover color), not an additive toggle.
 */
@Component({
  selector: 'app-select-list',
  imports: [SearchInput],
  templateUrl: './select-list.html',
})
export class SelectList {
  /** Show the search header (Figma "search" row). */
  readonly search = input(false);
  /** Search field value. Two-way bindable via [(searchValue)]. */
  readonly searchValue = model('');
  /** Search field placeholder. */
  readonly searchPlaceholder = input('Search');
  /** Empty-state message. When set, replaces the projected rows with a centered message (e.g. no search results). */
  readonly emptyMessage = input<string | null>(null);
  /** Footer action row: no footer, an "add" action, or a destructive "delete" action (Figma's own default "+ Action" vs the real "Delete Form" usage in node 7971:13939). */
  readonly footerAction = input<SelectListFooterAction>('none');
  /** Footer action label text. */
  readonly footerLabel = input('Action');
  /** Emitted when the footer action is clicked. */
  readonly footerActionClick = output<void>();

  protected readonly footerActionClasses = computed(() => {
    const base =
      'flex items-center gap-0.5 w-full p-2 bg-transparent border-none rounded-default cursor-pointer transition-colors duration-[120ms] focus-visible:outline-none focus-visible:shadow-focus';
    if (this.footerAction() === 'delete') {
      return `${base} text-text-error hover:bg-action-transparent-hover hover:text-text-error-hover active:bg-action-transparent-hover`;
    }
    return `${base} text-text hover:bg-action-transparent active:bg-action-transparent-hover`;
  });
}
