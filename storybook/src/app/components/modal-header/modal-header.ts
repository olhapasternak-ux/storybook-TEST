import { Component, input, output } from '@angular/core';
import { ModalTitle } from '../modal-title/modal-title';

/**
 * ModalHeader — the top section of a modal: an optional leading icon, the
 * title, and a trailing close (×) button. Mirrors the Figma
 * "modal-section / title" component (node `355:807`); exposed in Storybook as
 * ModalHeader because "section / title" is an internal Figma grouping, not a
 * meaningful public name (a modal has one header, not a "section title").
 *
 * Two header types:
 * - **title** (default) — reuses the {@link ModalTitle} atom (single-line, as
 *   Figma nests it), driven by the `title` input.
 * - **stepper** — project any center content to replace the title, e.g.
 *   `<app-modal-header><app-stepper .../></app-modal-header>`. Mirrors the
 *   Figma "modal-section > title" instance that embeds a Stepper. Content
 *   projection keeps this decoupled from Stepper's own data model.
 *
 * The leading icon is the design system's decorative placeholder square
 * (Figma "chip input + label"), gated by the `showIcon` boolean — which is a
 * HIDDEN boolean in Figma (`Show icon`, default off, the layer starts
 * invisible). The close affordance is a `button / transparent` at
 * `size="medium"` (32px) whose glyph is the project's canonical
 * `ic/outline/x-close-small` (`M2 2L10 10 …`), reused 1:1 from Chip /
 * Control / SearchInput (12u viewBox, stroke 1.2, rendered at 12px). All
 * visuals use `@theme` tokens.
 */
@Component({
  selector: 'app-modal-header',
  templateUrl: './modal-header.html',
  imports: [ModalTitle],
})
export class ModalHeader {
  /** Title text (Figma nested "modal-title"). */
  readonly title = input('Title');
  /** Show the leading decorative icon square (Figma hidden boolean "Show icon"). */
  readonly showIcon = input(false);

  /** Fires when the close (×) button is activated. */
  readonly closed = output<void>();
}
