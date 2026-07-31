import { Component } from '@angular/core';

/**
 * SelectListSubtitle — a section-label row for grouping rows inside
 * SelectList's main list (Figma "select-actions > subtitle", node
 * 8497:53487, seen in "select-list / base" node 8497:53426). Deliberately
 * its own component (not a plain projected `<div>`): content projected
 * into SelectList's `<ng-content>` lives in the *consumer's* Angular
 * view-encapsulation scope, so CSS defined in `select-list.css` could
 * never reach a plain projected element (the same issue `emptyMessage`
 * worked around) — a real component's own styles always apply wherever
 * it's used, so this stays correctly styled when projected.
 */
@Component({
  selector: 'app-select-list-subtitle',
  templateUrl: './select-list-subtitle.html',
})
export class SelectListSubtitle {}
