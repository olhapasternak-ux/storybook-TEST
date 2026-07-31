import { Component, input } from '@angular/core';
import { Tag, TagStatus } from '../tag/tag';

/**
 * InputLabel — reusable design-system label row for form inputs. Mirrors
 * the Figma "Input/Label" component (node 7641:4631): text + required
 * asterisk + "(Optional)" + info tooltip icon + a trailing Tag.
 *
 * The trailing badge reuses this project's own <app-tag> directly — Figma's
 * own instance is a Tag (status=yellow, type=weak, size=small, icon hidden),
 * not a separate component. `tagStatus` exposes Tag's status so callers
 * aren't locked to yellow. Confirmed `small` (not `default`) from the
 * instance's own zero vertical padding — Tag's `default` size always has
 * non-zero vertical padding in this design system, `small` doesn't.
 *
 * The info tooltip icon (Figma "ic/outline/info", node 7641:4628) is the
 * real vector pulled 1:1 from Figma's own SVG export, not a CSS
 * approximation — an earlier pass here used a hand-drawn circle+dot
 * placeholder instead.
 *
 * Static — no interactive states. All visuals use @theme tokens.
 */
@Component({
  selector: 'app-input-label',
  imports: [Tag],
  templateUrl: './input-label.html',
})
export class InputLabel {
  /** Show the red required asterisk (Figma "required"). */
  readonly required = input(false);
  /** Show the "(Optional)" hint (Figma "optional"). */
  readonly optional = input(false);
  /** Show the info tooltip icon (Figma "tooltip"). */
  readonly tooltip = input(false);
  /** Show the trailing Tag badge (Figma "tag"). */
  readonly tag = input(false);
  /** Tag label text, when `tag` is shown. */
  readonly tagLabel = input('Tag_name');
  /** Tag status/color, when `tag` is shown (Figma's own instance uses "yellow"). */
  readonly tagStatus = input<TagStatus>('yellow');
}
