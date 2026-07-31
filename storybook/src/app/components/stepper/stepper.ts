import { Component, computed, input } from '@angular/core';
import { StepHeader, StepHeaderVariant } from '../step-header/step-header';

export interface StepperStep {
  /** Label text for the step. */
  label: string;
  /**
   * Explicit state. Omit to let the Stepper derive it from `activeIndex`
   * (before → completed, at → current, after → not-started). Set explicitly
   * for one-off states like `loading`.
   */
  variant?: StepHeaderVariant;
  /** Show the trailing info icon on this step. */
  info?: boolean;
}

/**
 * Stepper — a horizontal row of {@link StepHeader}s. Mirrors the Figma
 * "Stepper" component (node `2718:91877`): `flex gap-[8px]` of step-header
 * instances, each carrying its own trailing connector; the last step drops
 * the connector.
 *
 * Two ways to drive it:
 * - **Derived** (default): pass plain `steps` + `activeIndex`; steps before
 *   the active one become `completed`, the active one `current`, the rest
 *   `not-started`.
 * - **Explicit**: give any step its own `variant` (e.g. `loading`) to
 *   override the derived value.
 *
 * The step number is the 1-based position; the connector is drawn on every
 * step except the last. All visuals come from `StepHeader` (design tokens).
 */
@Component({
  selector: 'app-stepper',
  imports: [StepHeader],
  templateUrl: './stepper.html',
})
export class Stepper {
  /** Ordered steps to render. */
  readonly steps = input<StepperStep[]>([]);
  /** Zero-based index of the current step (used when a step has no explicit variant). */
  readonly activeIndex = input(0);

  protected readonly resolved = computed(() => {
    const steps = this.steps();
    return steps.map((step, i) => ({
      label: step.label,
      info: step.info ?? false,
      stepNumber: i + 1,
      variant: step.variant ?? this.deriveVariant(i),
      connector: i < steps.length - 1,
    }));
  });

  private deriveVariant(index: number): StepHeaderVariant {
    const active = this.activeIndex();
    if (index < active) return 'completed';
    if (index === active) return 'current';
    return 'not-started';
  }
}
