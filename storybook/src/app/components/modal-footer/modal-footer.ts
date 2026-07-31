import { Component, input, output } from '@angular/core';
import { Button } from '../button/button';

/**
 * ModalFooter — the bottom action bar of a modal. Mirrors the Figma
 * "modal-section / actions" component (node `355:804`); exposed in Storybook
 * as ModalFooter (a modal has one footer; "section / actions" is an internal
 * Figma grouping name).
 *
 * Right-aligned by default: a secondary `outline` button + a primary `filled`
 * button, both reusing the existing {@link Button} atom at `size="medium"`
 * (32px — the modal's button size, matching the header close button).
 * `leftAction` is a
 * HIDDEN boolean in Figma (`left-action`, default off, layer starts
 * invisible) that reveals a far-left outline button (typically a
 * "Cancel"/back affordance separated from the primary actions). All visuals
 * come from `Button` (design tokens).
 */
@Component({
  selector: 'app-modal-footer',
  templateUrl: './modal-footer.html',
  imports: [Button],
})
export class ModalFooter {
  /** Show the far-left outline button (Figma hidden boolean "left-action"). */
  readonly leftAction = input(false);
  /** Label of the far-left button (Figma "Action"). */
  readonly leftActionLabel = input('Action');
  /** Label of the secondary (outline) button (Figma "Action"). */
  readonly secondaryLabel = input('Action');
  /** Label of the primary (filled) button (Figma "Action"). */
  readonly primaryLabel = input('Action');

  /** Fires when the far-left button is activated. */
  readonly leftActionClick = output<void>();
  /** Fires when the secondary (outline) button is activated. */
  readonly secondaryClick = output<void>();
  /** Fires when the primary (filled) button is activated. */
  readonly primaryClick = output<void>();
}
