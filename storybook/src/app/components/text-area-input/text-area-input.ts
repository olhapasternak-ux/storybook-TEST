import { Component, input, model } from '@angular/core';
import { InputLabel } from '../input-label/input-label';
import { TagStatus } from '../tag/tag';
import { InputHelperText, InputHelperTextType, InputHelperTextSize } from '../input-helper-text/input-helper-text';

let uid = 0;

/**
 * TextAreaInput — a multi-line form field. Mirrors the Figma
 * "TextAreaInput" component (node 7658:5131), whose only two top-level
 * boolean properties are `label` and `count` (both added here as
 * `showLabel`/`showCount`) — every other visual lives on nested Figma
 * instances: `Input/Label` (itself a fixed instance with
 * optional/required/tag/tooltip all forced off in this demo) and a
 * `Control` instance used as the textarea box (its own Default/Hover/
 * Focus/Error/Disabled states, not re-exposed as TextAreaInput
 * properties). Same reasoning as `FieldInput`/`TokenInput`: those
 * nested-instance overrides have no Angular equivalent, so this
 * component forwards each part's own inputs directly.
 *
 * The textarea box reuses `Control`'s exact Default-state tokens
 * (background/border/radius/shadow/padding all identical — confirmed
 * from the Figma export, this literally is a `Control` instance) rather
 * than `TokenInput`'s wrapper, which had different padding. It isn't a
 * reused `<app-control>` markup, though — `Control` renders a single-line
 * `<input>`; this needs a real `<textarea>` with top-aligned, wrapping
 * multi-line text and a flexible height instead.
 *
 * The bottom-right resize glyph (Figma "ic/outline/Resize", node
 * 7646:15495) is the real vector pulled 1:1 from Figma's own SVG export,
 * layered decoratively (pointer-events: none) over the textarea's own
 * native `resize: vertical` handle — real resize behavior, Figma-exact
 * icon, not a custom drag implementation.
 *
 * All visuals use @theme tokens.
 */
@Component({
  selector: 'app-text-area-input',
  imports: [InputLabel, InputHelperText],
  templateUrl: './text-area-input.html',
})
export class TextAreaInput {
  /** Show the label row (Figma "label"). */
  readonly showLabel = input(true);
  /** Show the character-count row (Figma "count"). */
  readonly showCount = input(true);
  /** Show the helper text, sharing the support row with the counter. Not a Figma "TextAreaInput" property — added since a count with no room for a validation/guidance message isn't enough on its own, same reasoning as FieldInput/TokenInput's own helper text. */
  readonly showHelperText = input(false);

  // ── InputLabel pass-through ────────────────────────────────────────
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

  // ── Textarea ────────────────────────────────────────────────────────
  /** Field value. Two-way bindable via [(value)]. */
  readonly value = model('');
  /** Placeholder text. */
  readonly placeholder = input('Enter a description...');
  /** Disables the field. */
  readonly disabled = input(false);
  /** Error state — pair with a helper/error message at the call site. */
  readonly error = input(false);
  /** Character limit shown in the counter (Figma demos "0/200"). `null` shows a plain running count with no limit and no native `maxlength`. */
  readonly maxLength = input<number | null>(200);
  /** Visible text rows before the native vertical resize handle takes over. */
  readonly rows = input(3);

  // ── InputHelperText pass-through ────────────────────────────────────
  /** Helper text content, when `showHelperText` is true. */
  readonly helperCaption = input('Helper text');
  /** Helper text tone — sync with `error` for a matching message. */
  readonly helperType = input<InputHelperTextType>('default');
  /** Helper text size. */
  readonly helperSize = input<InputHelperTextSize>('S');
  /** Show the helper text's leading icon. */
  readonly helperIcon = input(false);

  protected readonly inputId = `text-area-input-${uid++}`;

  protected onInput(event: Event): void {
    this.value.set((event.target as HTMLTextAreaElement).value);
  }

  protected counterText(): string {
    const length = this.value().length;
    const max = this.maxLength();
    return max != null ? `${length}/${max}` : `${length}`;
  }
}
