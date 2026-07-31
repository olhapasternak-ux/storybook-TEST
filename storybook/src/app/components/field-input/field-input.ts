import { Component, input, model } from '@angular/core';
import { InputLabel } from '../input-label/input-label';
import { TagStatus } from '../tag/tag';
import { Control, ControlSize } from '../control/control';
import { InputHelperText, InputHelperTextType, InputHelperTextSize } from '../input-helper-text/input-helper-text';

/**
 * FieldInput — a full form field composed of this project's own
 * <app-input-label>, <app-control>, and <app-input-helper-text>. Mirrors
 * the Figma "FieldInput" component (node 7643:18873), whose only top-level
 * variant properties are `label` and `helperText` (show/hide each row) —
 * every other visual (required/optional/tag, size/error/icons, helper
 * type) lives on the nested Figma instances, not on FieldInput itself.
 *
 * Those nested-instance overrides have no Angular equivalent (no
 * per-instance property overrides), so this component forwards each
 * child's own inputs directly — same reasoning as SegmentedControl
 * generalizing Tab's fixed Figma `count` demo into a real `items` array:
 * without forwarding, this molecule would be frozen to Figma's literal
 * "Label" / "Input" / "Helper text" demo content.
 *
 * All visuals use @theme tokens (via the three child components — no
 * additional styling of its own beyond the column layout).
 */
@Component({
  selector: 'app-field-input',
  imports: [InputLabel, Control, InputHelperText],
  templateUrl: './field-input.html',
})
export class FieldInput {
  /** Show the label row (Figma "label"). */
  readonly showLabel = input(true);
  /** Show the helper text row (Figma "helperText"). */
  readonly showHelperText = input(true);

  // ── InputLabel pass-through (node 7641:4631) ──────────────────────────
  /** Label text content. */
  readonly labelText = input('Label');
  /** Show the red required asterisk. */
  readonly required = input(false);
  /** Show the "(Optional)" hint. */
  readonly optional = input(false);
  /** Show the info tooltip icon. */
  readonly tooltip = input(false);
  /** Show the trailing Tag badge. */
  readonly tag = input(false);
  /** Tag label text, when `tag` is shown. */
  readonly tagLabel = input('Tag_name');
  /** Tag status/color, when `tag` is shown. */
  readonly tagStatus = input<TagStatus>('yellow');

  // ── Control pass-through (node 7628:4731) ─────────────────────────────
  /** Figma "size" ([40] default / [32] medium / [24] inline). */
  readonly size = input<ControlSize>('default');
  /** Disables the control. */
  readonly disabled = input(false);
  /** Error state — pair with `helperType="error"` for a matching message. */
  readonly error = input(false);
  /** Show the leading icon slot. */
  readonly prefixIcon = input(false);
  /** Show the leading avatar/image slot. */
  readonly image = input(false);
  /** Show the trailing icon slot. */
  readonly suffixIcon = input(false);
  /** Show a clear ("×") button once there's a value. */
  readonly clearable = input(false);
  /** Show the trailing loading spinner. */
  readonly loading = input(false);
  /** Placeholder text. */
  readonly placeholder = input('Input');
  /** Field value. Two-way bindable via [(value)]. */
  readonly value = model('');

  // ── InputHelperText pass-through (node 7628:5140) ─────────────────────
  /** Helper text content, when `showHelperText` is true. */
  readonly helperCaption = input('Helper text');
  /** Helper text tone — sync with `error` for a matching message. */
  readonly helperType = input<InputHelperTextType>('default');
  /** Helper text size. */
  readonly helperSize = input<InputHelperTextSize>('S');
  /** Show the helper text's leading icon. */
  readonly helperIcon = input(false);
}
