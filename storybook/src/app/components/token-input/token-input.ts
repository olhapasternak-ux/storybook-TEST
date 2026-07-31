import { Component, input, model, signal } from '@angular/core';
import { InputLabel } from '../input-label/input-label';
import { TagStatus } from '../tag/tag';
import { Chip } from '../chip/chip';
import { InputHelperText, InputHelperTextType, InputHelperTextSize } from '../input-helper-text/input-helper-text';

let uid = 0;

/**
 * TokenInput — a form field for entering an unbounded list of freeform
 * tokens/tags, each rendered as this project's own dismissable
 * <app-chip>. Mirrors the Figma "TokenInput" component (node 7653:2370):
 * Input/Label + a Control-like wrapper holding N dismissable outline
 * Chips (wrapping onto multiple lines) + Input/FieldSupport (helper
 * text). Figma's own demo instance is frozen at exactly 2 chips —
 * generalized here to a real `tokens` array (model, unbounded), same
 * reasoning as SegmentedControl generalizing Tab's fixed Figma `count`
 * demo: a tokens input capped at a fixed count isn't a coherent component.
 *
 * Figma shows the chip container as static content with no visible text
 * caret, but a tokens input with no way to actually type a new token
 * isn't usable — a real native `<input>` is embedded after the last chip
 * (Enter/comma commits it as a new token; Backspace on an empty draft
 * removes the last token), matching Control's own precedent of wrapping
 * a real `<input>` instead of a static mockup.
 *
 * The container itself (border/radius/shadow/padding) is NOT a reuse of
 * `<app-control>` — Figma's own instance uses different padding (uniform
 * 8px vs Control's 8/12 split) since it holds wrapping chips instead of a
 * single line of text, so it's styled directly here instead of forcing
 * Control's markup to fit.
 *
 * All visuals use @theme tokens.
 */
@Component({
  selector: 'app-token-input',
  imports: [InputLabel, Chip, InputHelperText],
  templateUrl: './token-input.html',
})
export class TokenInput {
  /** Show the label row (Figma "label"). */
  readonly showLabel = input(true);
  /** Show the helper text row (Figma "helperText"). */
  readonly showHelperText = input(true);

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

  // ── Tokens ──────────────────────────────────────────────────────────
  /** The current list of tokens, each rendered as a dismissable Chip. Two-way bindable via [(tokens)] — unbounded (Figma's own demo is frozen at 2). */
  readonly tokens = model<string[]>([]);
  /** Disables adding new tokens and removing existing ones. */
  readonly disabled = input(false);
  /** Error state — pair with `helperType="error"` for a matching message. */
  readonly error = input(false);
  /** Placeholder shown in the draft input when there are no tokens yet. */
  readonly placeholder = input('Add a token');

  // ── InputHelperText pass-through ────────────────────────────────────
  /** Helper text content, when `showHelperText` is true. */
  readonly helperCaption = input('Helper text');
  /** Helper text tone — sync with `error` for a matching message. */
  readonly helperType = input<InputHelperTextType>('default');
  /** Helper text size. */
  readonly helperSize = input<InputHelperTextSize>('S');
  /** Show the helper text's leading icon. */
  readonly helperIcon = input(false);

  protected readonly inputId = `token-input-${uid++}`;
  /** Current in-progress draft text, not yet committed as a token. */
  protected readonly draft = signal('');

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      this.commitDraft();
    } else if (event.key === 'Backspace' && !this.draft() && this.tokens().length) {
      this.tokens.update((tokens) => tokens.slice(0, -1));
    }
  }

  protected onInput(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
  }

  protected removeToken(index: number): void {
    if (this.disabled()) return;
    this.tokens.update((tokens) => tokens.filter((_, i) => i !== index));
  }

  private commitDraft(): void {
    const value = this.draft().trim();
    if (!value || this.disabled()) return;
    this.tokens.update((tokens) => [...tokens, value]);
    this.draft.set('');
  }
}
