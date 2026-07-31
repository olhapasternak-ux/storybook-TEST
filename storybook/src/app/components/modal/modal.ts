import { Component } from '@angular/core';

/**
 * Modal — the window shell of a dialog. Provides the elevated rounded
 * container and stacks three projected regions: a header, a scrollable body,
 * and a footer. Mirrors the Figma modal frames (e.g. "Add Attachments", node
 * `2734:91950`): a `surface` card with `radius/medium`, a hairline
 * `border/transparent` and the `Surface/3-Elevation` shadow.
 *
 * Composition (organism) — it does not own header/footer chrome; project the
 * design-system parts into the named slots:
 *
 * ```html
 * <app-modal>
 *   <app-modal-header modalHeader title="New Item" (closed)="close()" />
 *   <div modalBody class="flex flex-col gap-4">…fields…</div>
 *   <app-modal-footer modalFooter secondaryLabel="Cancel" primaryLabel="Save" />
 * </app-modal>
 * ```
 *
 * The header and footer bring their own full-width bars (border + padding);
 * the body region adds the `p-3` padding and scrolls when content overflows.
 * All visuals use `@theme` tokens.
 */
@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
})
export class Modal {}
