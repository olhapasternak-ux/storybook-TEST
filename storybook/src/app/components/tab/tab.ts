import { Component, computed, input } from '@angular/core';
import { IconBadge } from '../icon-badge/icon-badge';

export type TabType = 'outline' | 'secondary' | 'tertiary' | 'selector';

// Per (type, selected) branch — each a complete, mutually-exclusive string.
// `enabled:` guards every hover/focus-visible variant (mirrors the
// original's `:not(.tab--disabled)` guards); `disabled:` itself is a real
// native-button pseudo-class (safe to layer on top regardless of variant
// complexity — see TYPE_DISABLED below).
const TYPE_STATE: Record<string, string> = {
  'outline|false':
    'bg-surface border-border-level-1 text-text-secondary hover:enabled:bg-surface-level-1 focus-visible:enabled:border-border-level-1 focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none focus-visible:enabled:text-text',
  'outline|true':
    'bg-surface-primary-level-2 border-border-primary text-text focus-visible:enabled:border-border-level-1 focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none',
  'secondary|false':
    'bg-surface border-transparent text-text-secondary hover:enabled:bg-surface-level-2 focus-visible:enabled:bg-surface focus-visible:enabled:border-transparent focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none focus-visible:enabled:text-text',
  'secondary|true':
    // Figma-confirmed quirk: Selected+Secondary turns label/icon PURPLE
    // (text/link/hover), unlike every other type's Selected (stays black).
    'bg-surface-primary-level-1 border-transparent text-text-link-hover focus-visible:enabled:bg-surface focus-visible:enabled:border-transparent focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none focus-visible:enabled:text-text',
  'tertiary|false':
    // Figma-confirmed quirk: Hover+Tertiary turns label/icon BLACK, while
    // Hover+Outline/Secondary stay grey.
    'bg-transparent border-transparent text-text-secondary hover:enabled:bg-surface-level-2 hover:enabled:text-text focus-visible:enabled:bg-surface focus-visible:enabled:border-border-level-1 focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none focus-visible:enabled:text-text',
  'tertiary|true':
    'bg-surface border-transparent text-text focus-visible:enabled:bg-surface focus-visible:enabled:border-border-level-1 focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none',
  'selector|false':
    'bg-surface border-border-level-1 text-text-secondary hover:enabled:bg-surface-level-1 hover:enabled:border-border-level-1 focus-visible:enabled:border-border-level-1 focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none focus-visible:enabled:text-text',
  'selector|true':
    // Selected+Selector stays black — confirms Secondary's purple above is
    // that type's own quirk, not shared by the visually similar Selector.
    'bg-surface-primary-level-1 border-border-primary text-text focus-visible:enabled:border-border-level-1 focus-visible:enabled:shadow-focus focus-visible:enabled:outline-none',
};

const TYPE_DISABLED: Record<TabType, string> = {
  outline: 'disabled:bg-surface disabled:border-border',
  secondary: 'disabled:bg-surface-level-1 disabled:border-transparent',
  tertiary: 'disabled:bg-surface disabled:border-transparent',
  selector: 'disabled:bg-surface disabled:border-border',
};

/**
 * Tab — reusable design-system tab/segmented-control item. Mirrors the
 * Figma "Tab" component (node 427:3691): properties type (Outline/Secondary/
 * tertiary/Selector), state (Default/Hover/Focused/Selected/Disabled),
 * leftIcon, name (label visibility), counter. Hover/Focused are CSS
 * interaction states; selected/disabled are real props (persistent states,
 * not transient interactions) — same reasoning as Checkbox's `checked`.
 *
 * The counter reuses two different Figma sub-components depending on type:
 * - secondary / tertiary → this project's own <app-icon-badge> (node 198:256)
 * - outline / selector   → Figma's "BadgeCount" (node 433:6506), which has
 *   no other consumer in this codebase yet, so it's kept as a private
 *   template fragment here rather than promoted to its own component.
 *
 * All visuals use @theme tokens via Tailwind utility classes.
 *
 * `--tab-width`/`--tab-height`/`--tab-padding`/`--tab-label-size`/
 * `--tab-label-line-height` stay as CSS custom-property hooks (Tailwind
 * arbitrary values reading them with the Figma defaults as fallback) so
 * SegmentedControl can still resize/stretch a tertiary Tab without
 * `::ng-deep` — custom properties inherit through Angular's emulated
 * encapsulation even though plain descendant selectors can't reach this
 * component's internal DOM.
 *
 * The host carries `group` so the outline/selector counter fragment (a
 * real descendant, not a sibling) can react to the button's own
 * `:focus-visible` via `group-focus-visible:` — `selected`/`disabled`
 * only need `computed()` since they're reactive component state, not
 * transient DOM pseudo-classes.
 */
@Component({
  selector: 'app-tab',
  imports: [IconBadge],
  templateUrl: './tab.html',
})
export class Tab {
  /** Visual style (Figma "type"). */
  readonly type = input<TabType>('outline');
  /** Persistent selected state (Figma "state=Selected"). */
  readonly selected = input(false);
  /** Disables interaction (Figma "state=Disabled"). */
  readonly disabled = input(false);
  /** Show the leading icon (Figma "leftIcon"). */
  readonly leftIcon = input(true);
  /** Show the label text (Figma "name"). */
  readonly showLabel = input(true);
  /** Label text (Figma "text"). */
  readonly label = input('Name');
  /** Show the counter/badge (Figma "counter"). */
  readonly counter = input(true);
  /** Counter value (Figma badge/BadgeCount content). */
  readonly count = input<string | number>(1);

  protected readonly containerClasses = computed(() => {
    const type = this.type();
    const sizePart = type === 'selector' ? 'h-auto py-4 px-2' : 'h-[var(--tab-height,calc(var(--spacing)*8))] p-[var(--tab-padding,var(--spacing))]';
    return [
      'tab group inline-flex items-center justify-center w-[var(--tab-width,auto)] rounded-default border transition-colors duration-[120ms]',
      'disabled:text-text-disabled disabled:cursor-not-allowed',
      sizePart,
      TYPE_STATE[`${type}|${this.selected()}`],
      TYPE_DISABLED[type],
    ].join(' ');
  });

  protected readonly iconClasses = computed(() => `inline-flex items-center justify-center box-content p-0.5 text-inherit ${this.type() === 'selector' ? 'w-6 h-6' : 'w-5 h-5'}`);

  protected readonly badgeCountClasses = computed(() => {
    const base =
      'inline-flex items-center justify-center px-1.5 rounded-xs text-caption-medium uppercase whitespace-nowrap group-focus-visible:bg-surface-primary-level-2 group-focus-visible:text-text-link';
    const bg = this.selected() ? 'bg-surface-primary-level-2' : 'bg-action-transparent';
    const text = this.disabled() ? 'text-text-disabled' : this.selected() ? 'text-text-link' : 'text-text-secondary';
    return `${base} ${bg} ${text}`;
  });

  protected onClick(event: Event): void {
    if (this.disabled()) {
      event.preventDefault();
    }
  }
}
