import type { Meta, StoryObj } from '@storybook/angular';
import { FieldInput } from './field-input';

/** White surround so the field reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block; width:304px;">${inner}</div>`;

/**
 * FieldInput — mirrors the Figma "FieldInput" component (node 7643:18873):
 * a full form field composed of Input/Label + Input/Control + Input/Helper
 * Text. Figma's own top-level properties are only `label`/`helperText`
 * (show/hide each row) — every other prop here forwards straight through
 * to the underlying InputLabel/Control/InputHelperText, generalizing past
 * Figma's fixed "Label"/"Input"/"Helper text" demo instance so the
 * molecule is actually usable with real content.
 */
const meta: Meta<FieldInput> = {
  title: 'Molecules/FieldInput',
  component: FieldInput,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7643-18873',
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
    size: { control: 'inline-radio', options: ['default', 'medium', 'small'], description: 'Control size ([40]/[32]/[24], Figma calls the last one "inline")' },
    disabled: { control: 'boolean', description: 'Disables the control' },
    error: { control: 'boolean', description: 'Error state — pair with helperType="error"' },
    prefixIcon: { control: 'boolean', description: 'Show the leading icon' },
    image: { control: 'boolean', description: 'Show the leading avatar' },
    suffixIcon: { control: 'boolean', description: 'Show the trailing icon' },
    clearable: { control: 'boolean', description: 'Show a clear button once there\'s a value' },
    loading: { control: 'boolean', description: 'Show the trailing spinner' },
    placeholder: { control: 'text', description: 'Placeholder text' },
    value: { control: 'text', description: 'Field value (two-way bindable)' },
    helperCaption: { control: 'text', description: 'Helper text content' },
    helperType: { control: 'inline-radio', options: ['default', 'error'], description: 'Helper text tone' },
    helperSize: { control: 'inline-radio', options: ['S', 'M'], description: 'Helper text size' },
    helperIcon: { control: 'boolean', description: 'Show the helper text\'s leading icon' },
  },
  args: {
    showLabel: true, showHelperText: true, labelText: 'Label', required: false, optional: false,
    tooltip: false, tag: false, tagLabel: 'Tag_name', tagStatus: 'yellow',
    size: 'default', disabled: false, error: false, prefixIcon: false, image: false,
    suffixIcon: false, clearable: false, loading: false, placeholder: 'Input', value: '',
    helperCaption: 'Helper text', helperType: 'default', helperSize: 'S', helperIcon: false,
  },
  // Same reasoning as Control's own story: `value` uses model(), so args
  // must be kept in sync via (valueChange) or Storybook's re-render stomps
  // whatever the user just typed/cleared.
  render: (args, { updateArgs }) => ({
    props: { ...args, onValueChange: (value: string) => updateArgs({ value }) },
    template: white(`
      <app-field-input
        [showLabel]="showLabel" [showHelperText]="showHelperText"
        [labelText]="labelText" [required]="required" [optional]="optional" [tooltip]="tooltip"
        [tag]="tag" [tagLabel]="tagLabel" [tagStatus]="tagStatus"
        [size]="size" [disabled]="disabled" [error]="error" [prefixIcon]="prefixIcon" [image]="image"
        [suffixIcon]="suffixIcon" [clearable]="clearable" [loading]="loading" [placeholder]="placeholder"
        [value]="value" (valueChange)="onValueChange($event)"
        [helperCaption]="helperCaption" [helperType]="helperType" [helperSize]="helperSize" [helperIcon]="helperIcon"
      ></app-field-input>
    `),
  }),
};
export default meta;
type Story = StoryObj<FieldInput>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── LABEL VARIANTS ────────────────────────────────────────────────────
export const Required: Story = { args: { required: true } };
export const Optional: Story = { args: { optional: true } };
export const WithTooltip: Story = { args: { tooltip: true } };
export const WithTag: Story = { args: { tag: true } };
export const FullLabel: Story = { args: { required: true, optional: true, tooltip: true, tag: true } };

// ─── STATES ────────────────────────────────────────────────────────────
export const ErrorState: Story = {
  args: { error: true, value: 'Input', helperType: 'error', helperCaption: 'This field is required' },
};
export const Disabled: Story = { args: { disabled: true, value: 'Input' } };

// ─── SLOTS ─────────────────────────────────────────────────────────────
export const Clearable: Story = { args: { clearable: true, value: 'Input' } };
export const WithHelperIcon: Story = { args: { helperIcon: true } };

// ─── EMPTY (no label, no helper text — just the bare control) ─────────
export const ControlOnly: Story = { args: { showLabel: false, showHelperText: false } };

// ─── EDGE CASES ────────────────────────────────────────────────────────
export const LongLabelAndHelperText: Story = {
  args: {
    labelText: 'A very long label that could wrap onto a second line',
    helperCaption: 'A correspondingly long helper message explaining the field requirements in more detail than usual',
  },
};

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:20px;">
        <app-field-input labelText="Default"></app-field-input>
        <app-field-input labelText="Required" [required]="true"></app-field-input>
        <app-field-input labelText="Optional" [optional]="true"></app-field-input>
        <app-field-input labelText="With tag" [tag]="true"></app-field-input>
        <app-field-input labelText="Error" [error]="true" value="Input" helperType="error" helperCaption="This field is required"></app-field-input>
        <app-field-input labelText="Disabled" [disabled]="true" value="Input"></app-field-input>
        <app-field-input labelText="Clearable" [clearable]="true" value="Input"></app-field-input>
        <app-field-input labelText="No helper text" [showHelperText]="false"></app-field-input>
      </div>
    `),
  }),
};
