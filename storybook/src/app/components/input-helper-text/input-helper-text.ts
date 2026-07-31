import { Component, input } from '@angular/core';

export type InputHelperTextType = 'default' | 'error';
export type InputHelperTextSize = 'S' | 'M';

/**
 * InputHelperText — reusable design-system helper/status text for form
 * inputs. Mirrors the Figma "Input/Helper Text" component (node 7628:5140):
 * properties type (Default/Error/Warning/Success), size (S/M), icon.
 *
 * Trimmed to Default/Error only — Warning/Success dropped per team
 * decision, not implemented.
 *
 * Static — no interactive states. All visuals use @theme tokens.
 */
@Component({
  selector: 'app-input-helper-text',
  templateUrl: './input-helper-text.html',
})
export class InputHelperText {
  /** Semantic tone (Figma "type"). */
  readonly type = input<InputHelperTextType>('default');
  /** Figma "size". */
  readonly size = input<InputHelperTextSize>('S');
  /** Show the leading icon (Figma "icon") — info glyph for `default`, an attention glyph (shared) for error/warning/success. */
  readonly icon = input(false);
}
