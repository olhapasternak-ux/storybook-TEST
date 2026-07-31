import type { Meta, StoryObj } from '@storybook/angular';
import { Checkbox } from './checkbox';

/**
 * Checkbox — mirrors the Figma "checkbox" component (node 276:25).
 * Real states: Default / Hover / Focus / Pressed / Disabled ×
 * unchecked / checked / indeterminate. Hover/Focus/Pressed are CSS interaction
 * states shown via the pseudo-states addon. No Error state (not in Figma).
 */
const meta: Meta<Checkbox> = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=276-25',
    },
  },
  argTypes: {
    checked: { control: 'boolean', description: 'Checked state' },
    indeterminate: { control: 'boolean', description: 'Mixed/partial state (Figma "Indeterminate")' },
    disabled: { control: 'boolean', description: 'Disables interaction' },
    name: { control: 'text', description: 'Form control name' },
    value: { control: 'text', description: 'Submitted value when checked' },
  },
  render: (args) => ({
    props: args,
    template: `<app-checkbox [checked]="checked" [indeterminate]="indeterminate" [disabled]="disabled" [name]="name" [value]="value">Label</app-checkbox>`,
  }),
};
export default meta;
type Story = StoryObj<Checkbox>;

/** All three selection states side by side. */
const tripletTemplate = `
  <div style="display:flex; gap:24px; align-items:center;">
    <app-checkbox [checked]="false">Unchecked</app-checkbox>
    <app-checkbox [checked]="true">Checked</app-checkbox>
    <app-checkbox [checked]="true" [indeterminate]="true">Indeterminate</app-checkbox>
  </div>
`;

// ─── DEFAULT (interactive) ───────────────────────────────────────────
export const Default: Story = {
  args: { checked: false, indeterminate: false, disabled: false, name: 'demo', value: 'a' },
};

export const Checked: Story = { args: { ...Default.args, checked: true } };
export const Indeterminate: Story = { args: { ...Default.args, checked: true, indeterminate: true } };

// ─── HOVER / FOCUS / PRESSED (all three selection states) ────────────
export const Hover: Story = {
  parameters: { pseudo: { hover: ['.checkbox__input'] } },
  render: () => ({ template: tripletTemplate }),
};
export const Focused: Story = {
  parameters: { pseudo: { focusVisible: ['.checkbox__input'] } },
  render: () => ({ template: tripletTemplate }),
};
export const Pressed: Story = {
  parameters: { pseudo: { active: ['.checkbox__input'] } },
  render: () => ({ template: tripletTemplate }),
};

// ─── DISABLED ────────────────────────────────────────────────────────
export const Disabled: Story = { args: { ...Default.args, disabled: true } };
export const DisabledChecked: Story = { args: { ...Default.args, disabled: true, checked: true } };
export const DisabledIndeterminate: Story = {
  args: { ...Default.args, disabled: true, checked: true, indeterminate: true },
};

// ─── ALL STATES GRID (static states) ─────────────────────────────────
export const AllStates: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:auto auto auto; gap:16px 32px; align-items:center;">
        <app-checkbox [checked]="false">Unchecked</app-checkbox>
        <app-checkbox [checked]="true">Checked</app-checkbox>
        <app-checkbox [checked]="true" [indeterminate]="true">Indeterminate</app-checkbox>
        <app-checkbox [checked]="false" [disabled]="true">Disabled off</app-checkbox>
        <app-checkbox [checked]="true" [disabled]="true">Disabled on</app-checkbox>
        <app-checkbox [checked]="true" [indeterminate]="true" [disabled]="true">Disabled mixed</app-checkbox>
      </div>
    `,
  }),
};
