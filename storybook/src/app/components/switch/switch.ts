import { Component, input, model } from '@angular/core';

let uid = 0;

/**
 * Switch — reusable design-system toggle.
 * Mirrors the Figma "Switch" component (node 101:245): properties
 * State (Default/hover/focused/disabled) and On/Off. Interaction states are CSS
 * pseudo-states; on/off and disabled are props. All visuals use @theme tokens.
 * (Figma defines no Pressed or Error state for this component.)
 */
@Component({
  selector: 'app-switch',
  templateUrl: './switch.html',
})
export class Switch {
  /** On/off state (Figma "On/Off"). Two-way bindable via [(checked)]. */
  readonly checked = model(false);
  /** Disables interaction (Figma "disabled"). */
  readonly disabled = input(false);
  /** Form control name. */
  readonly name = input('');
  /** Value submitted when on. */
  readonly value = input<string>();

  protected readonly inputId = `switch-${uid++}`;

  protected onChange(event: Event): void {
    this.checked.set((event.target as HTMLInputElement).checked);
  }
}
