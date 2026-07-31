import type { Meta, StoryObj } from '@storybook/angular';
import { TextAreaInput } from './text-area-input';

/** White surround so the field reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block; width:304px;">${inner}</div>`;

/**
 * TextAreaInput — mirrors the Figma "TextAreaInput" component (node
 * 7658:5131): Input/Label + a multi-line Control-instance textarea +
 * a right-aligned character counter. Figma's own top-level properties
 * are only `label`/`count` (show/hide each row) — every other prop here
 * forwards to InputLabel or the native `<textarea>`, same reasoning as
 * FieldInput/TokenInput.
 */
const meta: Meta<TextAreaInput> = {
  title: 'Molecules/TextAreaInput',
  component: TextAreaInput,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7658-5131',
    },
  },
  argTypes: {
    showLabel: { control: 'boolean', description: 'Show the label row (Figma "label")' },
    showCount: { control: 'boolean', description: 'Show the character-count row (Figma "count")' },
    showHelperText: { control: 'boolean', description: 'Show helper text, sharing the support row with the counter' },
    labelText: { control: 'text', description: 'Label text' },
    required: { control: 'boolean', description: 'Show the red required asterisk' },
    optional: { control: 'boolean', description: 'Show the "(Optional)" hint' },
    tooltip: { control: 'boolean', description: 'Show the info tooltip icon' },
    tag: { control: 'boolean', description: 'Show the trailing Tag badge' },
    tagLabel: { control: 'text', description: 'Tag label text' },
    tagStatus: { control: 'select', options: ['blue', 'purple', 'yellow', 'green', 'red', 'gray', 'light-gray', 'white'], description: 'Tag status/color' },
    value: { control: 'text', description: 'Field value (two-way bindable)' },
    placeholder: { control: 'text', description: 'Placeholder text' },
    disabled: { control: 'boolean', description: 'Disables the field' },
    error: { control: 'boolean', description: 'Error state' },
    maxLength: { control: 'number', description: 'Character limit shown in the counter (null = no limit, no native maxlength)' },
    rows: { control: 'number', description: 'Visible text rows before the native resize handle takes over' },
    helperCaption: { control: 'text', description: 'Helper text content, when showHelperText is true' },
    helperType: { control: 'inline-radio', options: ['default', 'error'], description: 'Helper text tone' },
    helperSize: { control: 'inline-radio', options: ['S', 'M'], description: 'Helper text size' },
    helperIcon: { control: 'boolean', description: 'Show the helper text\'s leading icon' },
  },
  args: {
    showLabel: true, showCount: true, showHelperText: false, labelText: 'Label', required: false, optional: false,
    tooltip: false, tag: false, tagLabel: 'Tag_name', tagStatus: 'yellow',
    value: '', placeholder: 'Enter a description...', disabled: false, error: false, maxLength: 200, rows: 3,
    helperCaption: 'Helper text', helperType: 'default', helperSize: 'S', helperIcon: false,
  },
  // `value` uses model(), same reasoning as Control's own story: without
  // syncing args back via (valueChange), Storybook's re-render would
  // stomp whatever the user just typed. `updateArgs` is only supplied by
  // the standalone story canvas, not the Docs-page "Usage" canvas — guard
  // with `?.` rather than let it throw there (see TokenInput's story).
  render: (args, { updateArgs }) => ({
    props: { ...args, onValueChange: (value: string) => updateArgs?.({ value }) },
    template: white(`
      <app-text-area-input
        [showLabel]="showLabel" [showCount]="showCount" [showHelperText]="showHelperText"
        [labelText]="labelText" [required]="required" [optional]="optional" [tooltip]="tooltip"
        [tag]="tag" [tagLabel]="tagLabel" [tagStatus]="tagStatus"
        [value]="value" (valueChange)="onValueChange($event)"
        [placeholder]="placeholder" [disabled]="disabled" [error]="error" [maxLength]="maxLength" [rows]="rows"
        [helperCaption]="helperCaption" [helperType]="helperType" [helperSize]="helperSize" [helperIcon]="helperIcon"
      ></app-text-area-input>
    `),
  }),
};
export default meta;
type Story = StoryObj<TextAreaInput>;

// ─── DEFAULT (interactive — type to fill in the counter) ──────────────
export const Default: Story = {};

// ─── LABEL VARIANTS ────────────────────────────────────────────────────
export const Required: Story = { args: { required: true } };
export const WithTag: Story = { args: { tag: true } };

// ─── STATES ────────────────────────────────────────────────────────────
export const Focus: Story = { parameters: { pseudo: { focus: ['.text-area-input__field'] } } };
export const ErrorState: Story = {
  args: { error: true, value: 'Too short', showHelperText: true, helperType: 'error', helperCaption: 'Must be at least 20 characters' },
};
export const Disabled: Story = { args: { disabled: true, value: 'Cannot be edited' } };

// ─── SLOTS ─────────────────────────────────────────────────────────────
export const NoCounter: Story = { args: { showCount: false, maxLength: null } };
export const NoLimit: Story = { args: { maxLength: null, value: 'Counts up with no upper bound' } };
export const WithHelperText: Story = { args: { showHelperText: true } };

// ─── EDGE CASES ────────────────────────────────────────────────────────
export const AtLimit: Story = {
  args: { maxLength: 20, value: 'Exactly twenty chars' },
};
export const LongContent: Story = {
  args: {
    value:
      'A much longer piece of body copy that wraps across several lines to prove the field grows and the native resize handle still works underneath the decorative Figma glyph.',
  },
};

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:20px;">
        <app-text-area-input labelText="Default"></app-text-area-input>
        <app-text-area-input labelText="Required" [required]="true"></app-text-area-input>
        <app-text-area-input labelText="Error" [error]="true" value="Too short" [showHelperText]="true" helperType="error" helperCaption="Must be at least 20 characters"></app-text-area-input>
        <app-text-area-input labelText="Disabled" [disabled]="true" value="Cannot be edited"></app-text-area-input>
        <app-text-area-input labelText="No counter" [showCount]="false"></app-text-area-input>
        <app-text-area-input labelText="With helper text" [showHelperText]="true"></app-text-area-input>
      </div>
    `),
  }),
};
