import { Component, input, model } from '@angular/core';

let uid = 0;

/**
 * Radio — reusable design-system control.
 * Mirrors the Figma "Radio" component (node 123:269): states Enabled / Hover /
 * Focus / Pressed / Disabled are handled as CSS interaction states; the Figma
 * "Active On/Off" property maps to `checked`. All visuals use @theme tokens.
 */
@Component({
  selector: 'app-radio',
  templateUrl: './radio.html',
})
export class Radio {
  /** Selected state (Figma "Active On/Off"). Two-way bindable via [(checked)]. */
  readonly checked = model(false);
  /** Disables interaction (Figma "Disabled"). */
  readonly disabled = input(false);
  /** Radio group name — native grouping so only one option is selectable. */
  readonly name = input('');
  /** Value submitted when this option is selected. */
  readonly value = input<string>();

  protected readonly inputId = `radio-${uid++}`;

  protected onChange(event: Event): void {
    this.checked.set((event.target as HTMLInputElement).checked);
  }
}
