import { Component, input, model } from '@angular/core';

let uid = 0;

/**
 * Checkbox — reusable design-system control.
 * Mirrors the Figma "checkbox" component (node 276:25): properties
 * state (Default/Hover/Focus/Pressed/Disabled), checked, and Indeterminate.
 * Interaction states are CSS pseudo-states; checked / indeterminate / disabled
 * are props. All visuals use @theme tokens.
 */
@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.html',
})
export class Checkbox {
  /** Checked state. Two-way bindable via [(checked)]. */
  readonly checked = model(false);
  /** Mixed/partial state (Figma "Indeterminate"). Two-way bindable. */
  readonly indeterminate = model(false);
  /** Disables interaction (Figma "Disabled"). */
  readonly disabled = input(false);
  /** Form control name. */
  readonly name = input('');
  /** Value submitted when checked. */
  readonly value = input<string>();

  protected readonly inputId = `checkbox-${uid++}`;

  protected onChange(event: Event): void {
    // Toggling always resolves the mixed state.
    this.indeterminate.set(false);
    this.checked.set((event.target as HTMLInputElement).checked);
  }
}
