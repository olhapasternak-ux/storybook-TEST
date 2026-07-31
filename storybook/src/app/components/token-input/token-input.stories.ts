import type { Meta, StoryObj } from '@storybook/angular';
import { TokenInput } from './token-input';

/** White surround so the field reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block; width:304px;">${inner}</div>`;

/**
 * TokenInput — mirrors the Figma "TokenInput" component (node 7653:2370):
 * a form field holding an unbounded list of freeform tokens, each a
 * dismissable Chip. Figma's own demo is frozen at exactly 2 chips —
 * generalized here to a real `tokens` array so any number of chips can be
 * added/removed, wrapping onto as many lines as needed.
 */
const meta: Meta<TokenInput> = {
  title: 'Molecules/TokenInput',
  component: TokenInput,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7653-2370',
    },
  },
  argTypes: {
    showLabel: { control: 'boolean', description: 'Show the label row (Figma "label")' },
    showHelperText: { control: 'boolean', description: 'Show the helper text row (Figma "helperText")' },
    labelText: { control: 'text', description: 'Label text' },
    required: { control: 'boolean', description: 'Show the red required asterisk' },
    optional: { control: 'boolean', description: 'Show the "(Optional)" hint' },
    tooltip: { control: 'boolean', description: 'Show the info tooltip icon' },
    tag: { control: 'boolean', description: 'Show the trailing Tag badge' },
    tagLabel: { control: 'text', description: 'Tag label text' },
    tagStatus: { control: 'select', options: ['blue', 'purple', 'yellow', 'green', 'red', 'gray', 'light-gray', 'white'], description: 'Tag status/color' },
    tokens: { control: 'object', description: 'Current tokens (two-way bindable, unbounded)' },
    disabled: { control: 'boolean', description: 'Disables adding/removing tokens' },
    error: { control: 'boolean', description: 'Error state — pair with helperType="error"' },
    placeholder: { control: 'text', description: 'Placeholder shown when there are no tokens yet' },
    helperCaption: { control: 'text', description: 'Helper text content' },
    helperType: { control: 'inline-radio', options: ['default', 'error'], description: 'Helper text tone' },
    helperSize: { control: 'inline-radio', options: ['S', 'M'], description: 'Helper text size' },
    helperIcon: { control: 'boolean', description: 'Show the helper text\'s leading icon' },
  },
  args: {
    showLabel: true, showHelperText: true, labelText: 'Label', required: false, optional: false,
    tooltip: false, tag: false, tagLabel: 'Tag_name', tagStatus: 'yellow',
    tokens: ['Label', 'Label'], disabled: false, error: false, placeholder: 'Add a token',
    helperCaption: 'Helper text', helperType: 'default', helperSize: 'S', helperIcon: false,
  },
  // `tokens` uses model(), same reasoning as Control's own `value` story:
  // without syncing args back via (tokensChange), Storybook's re-render
  // would stomp additions/removals with the static args array.
  // `updateArgs` is only supplied by the standalone story canvas — the
  // Docs-page "Usage" canvas calls this render fn without it, so guard
  // the call rather than let it throw there (the component's own model
  // still updates and renders fine either way; only the args panel sync
  // is skipped in Docs mode).
  render: (args, { updateArgs }) => ({
    props: { ...args, onTokensChange: (tokens: string[]) => updateArgs?.({ tokens }) },
    template: white(`
      <app-token-input
        [showLabel]="showLabel" [showHelperText]="showHelperText"
        [labelText]="labelText" [required]="required" [optional]="optional" [tooltip]="tooltip"
        [tag]="tag" [tagLabel]="tagLabel" [tagStatus]="tagStatus"
        [tokens]="tokens" (tokensChange)="onTokensChange($event)"
        [disabled]="disabled" [error]="error" [placeholder]="placeholder"
        [helperCaption]="helperCaption" [helperType]="helperType" [helperSize]="helperSize" [helperIcon]="helperIcon"
      ></app-token-input>
    `),
  }),
};
export default meta;
type Story = StoryObj<TokenInput>;

// ─── DEFAULT (interactive — type + Enter/comma to add, × or Backspace to remove) ──
export const Default: Story = {};

// ─── EMPTY (no tokens yet — placeholder shown) ─────────────────────────
export const Empty: Story = { args: { tokens: [] } };

// ─── UNBOUNDED — many tokens wrapping across multiple lines ────────────
export const ManyTokens: Story = {
  args: {
    tokens: ['Design', 'Engineering', 'Product', 'Marketing', 'Sales', 'Support', 'Legal', 'Finance', 'Operations', 'Research'],
  },
};

// ─── LABEL VARIANTS ────────────────────────────────────────────────────
export const Required: Story = { args: { required: true } };
export const WithTag: Story = { args: { tag: true } };

// ─── STATES ────────────────────────────────────────────────────────────
export const ErrorState: Story = {
  args: { error: true, helperType: 'error', helperCaption: 'At least one tag is required' },
};
export const Disabled: Story = { args: { disabled: true } };

// ─── EDGE CASES ────────────────────────────────────────────────────────
export const LongTokenLabel: Story = {
  args: { tokens: ['A surprisingly long token label that could wrap the chip itself'] },
};

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:20px;">
        <app-token-input labelText="Default" [tokens]="['Label', 'Label']"></app-token-input>
        <app-token-input labelText="Empty" [tokens]="[]"></app-token-input>
        <app-token-input labelText="Many tokens" [tokens]="['Design','Engineering','Product','Marketing','Sales']"></app-token-input>
        <app-token-input labelText="Error" [tokens]="['Label']" [error]="true" helperType="error" helperCaption="At least one tag is required"></app-token-input>
        <app-token-input labelText="Disabled" [tokens]="['Label', 'Label']" [disabled]="true"></app-token-input>
      </div>
    `),
  }),
};
