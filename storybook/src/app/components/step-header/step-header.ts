import { Component, computed, input } from '@angular/core';

export type StepHeaderVariant = 'not-started' | 'loading' | 'current' | 'completed';

// Per-variant, mutually-exclusive class strings (avoids the "two plain
// utilities fighting over one property" pitfall — see CLAUDE.md). Each map
// is keyed by the Figma variant so a state can never accidentally inherit a
// sibling's colour.

/** Circle indicator — border vs. filled fill, per variant. */
const CIRCLE: Record<StepHeaderVariant, string> = {
  'not-started': 'border border-border-level-1',
  loading: 'border border-border-level-1',
  current: 'border border-border-primary',
  completed: 'bg-action-primary text-text-white',
};

/** The "1" number inside the circle (not rendered for `completed`). */
const NUMBER: Record<'not-started' | 'loading' | 'current', string> = {
  'not-started': 'text-caption text-text-disabled',
  loading: 'text-caption text-text-disabled',
  current: 'text-caption-medium text-text-link',
};

/** Label typography + colour. `loading` renders a shimmer instead (template). */
const LABEL: Record<StepHeaderVariant, string> = {
  'not-started': 'text-body-md text-text-secondary',
  loading: '',
  current: 'text-body-md font-medium text-text',
  completed: 'text-body-md font-medium text-text',
};

/** Trailing connector line colour. */
const CONNECTOR: Record<StepHeaderVariant, string> = {
  'not-started': 'bg-surface-level-3',
  loading: 'bg-surface-level-3',
  current: 'bg-action-primary-disabled',
  completed: 'bg-action-primary-disabled',
};

/**
 * StepHeader — a single step in a stepper. Mirrors the Figma "step-header"
 * component set (node `724:2562`): variant = not started / Loading / current /
 * Completed, with a Default/Hover state on the interactive (current/completed)
 * variants only.
 *
 * The circle shows the step number for `not-started`/`loading`/`current` and
 * the real Figma check glyph (`ic/outline/check-small`) for `completed`.
 * `loading` reuses the greyed not-started circle and swaps the label for a
 * shimmering placeholder. Hover is a CSS interaction (only meaningful on
 * current/completed — Figma has no hover for not-started/loading); the
 * variant itself is a persistent prop, same reasoning as `Tab`/`Checkbox`.
 *
 * The optional `info` icon is the real `ic/outline/attention-round` glyph.
 * `connector` (Figma `stepDivider`) draws the trailing line — turn it off on
 * the last step. All visuals use `@theme` tokens via Tailwind utilities.
 */
@Component({
  selector: 'app-step-header',
  templateUrl: './step-header.html',
})
export class StepHeader {
  /** Step state (Figma "variant"). */
  readonly variant = input<StepHeaderVariant>('not-started');
  /** Label text (Figma "text"). */
  readonly label = input('Select pages');
  /** Number shown in the circle (ignored when `completed`). */
  readonly stepNumber = input<string | number>(1);
  /** Show the trailing info icon (Figma "info"). */
  readonly info = input(false);
  /** Draw the trailing connector line (Figma "stepDivider"). Off on last step. */
  readonly connector = input(true);

  protected readonly isCompleted = computed(() => this.variant() === 'completed');
  protected readonly isLoading = computed(() => this.variant() === 'loading');
  /** current/completed are clickable → they get a hover highlight. */
  protected readonly interactive = computed(
    () => this.variant() === 'current' || this.variant() === 'completed',
  );

  // Hover highlight bleeds -4px around the circle+label (Figma
  // `inset-[-4px_…_-4px_-4px]`). A same-colour 4px box-shadow ring extends the
  // fill outward without adding layout width — so the 8px inter-step gaps stay
  // exact in a Stepper — and, unlike a ::before, a plain `hover:` utility is
  // reliably driven by the Storybook pseudo-states addon.
  protected readonly stepClasses = computed(
    () =>
      `step-header inline-flex items-center gap-2 rounded-xs transition-[background-color,box-shadow] duration-[120ms] ${
        this.interactive()
          ? 'hover:bg-surface-level-1 hover:shadow-[0_0_0_4px_var(--color-surface-level-1)]'
          : ''
      }`,
  );

  protected readonly circleClasses = computed(
    () =>
      `inline-flex items-center justify-center shrink-0 size-5 rounded-full p-[3px] overflow-hidden ${
        CIRCLE[this.variant()]
      }`,
  );

  protected readonly numberClasses = computed(() => {
    const v = this.variant();
    const key = v === 'completed' ? 'current' : v; // completed shows no number
    return `${NUMBER[key]} leading-none text-center uppercase`;
  });

  protected readonly labelClasses = computed(() => `${LABEL[this.variant()]} whitespace-nowrap`);

  protected readonly connectorClasses = computed(
    () => `shrink-0 h-px w-5 rounded-full ${CONNECTOR[this.variant()]}`,
  );
}
