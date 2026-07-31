import { Component, input, model } from '@angular/core';
import { Tab } from '../tab/tab';

export type SegmentedControlSize = 'md' | 'sm';

/**
 * SegmentedControl — reusable design-system segmented control. Mirrors the
 * Figma "Segmented Control" component (node 7406:36633): a row of tertiary
 * Tabs sharing equal width, one of them selected. Figma demos it with a
 * fixed `count` (2/3/4) — that was just Figma's way of pre-baking example
 * instances, so this component generalizes to any number of `items` via a
 * real array input instead of capping at 4.
 *
 * Each segment renders through this project's own <app-tab type="tertiary">
 * (node 427:3691) — no separate visual logic is duplicated here, only the
 * equal-width row wrapper and the size=S/M height override (exposed by Tab
 * as `--tab-height` / `--tab-padding` / `--tab-label-size` custom properties,
 * so no ::ng-deep is needed).
 *
 * All visuals use @theme tokens.
 */
@Component({
  selector: 'app-segmented-control',
  imports: [Tab],
  templateUrl: './segmented-control.html',
})
export class SegmentedControl {
  /** Segment labels (Figma demos this fixed at 2–4 via "count"; generalized here to any length). */
  readonly items = input<string[]>([]);
  /** Selected segment index. Two-way bindable via [(selectedIndex)]. */
  readonly selectedIndex = model(0);
  /** Row height (Figma "size" M/S). */
  readonly size = input<SegmentedControlSize>('md');
  /** Show a leading icon on every segment. Not a Figma "Segmented Control" property (the Figma frame has no icon variant) — forwards to each Tab's own `leftIcon` (Figma "Tab" node 427:3691), added since Tab already supports it. */
  readonly showIcons = input(false);

  protected select(index: number): void {
    this.selectedIndex.set(index);
  }
}
