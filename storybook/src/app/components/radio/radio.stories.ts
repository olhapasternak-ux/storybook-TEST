import type { Meta, StoryObj } from '@storybook/angular';
import { Radio } from './radio';

/**
 * Radio — mirrors the Figma "Radio" component (node 123:269).
 * Real Figma states: Enabled / Hover / Focus / Pressed / Disabled × Active On/Off.
 * Hover / Focus / Pressed are CSS interaction states, shown here via the
 * pseudo-states addon. No invented states (Error was intentionally omitted —
 * it is not defined in Figma).
 */
const meta: Meta<Radio> = {
  title: 'Atoms/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=123-269',
    },
  },
  argTypes: {
    checked: { control: 'boolean', description: 'Selected state (Figma "Active On/Off")' },
    disabled: { control: 'boolean', description: 'Disables interaction' },
    name: { control: 'text', description: 'Radio group name' },
    value: { control: 'text', description: 'Submitted value when selected' },
  },
  render: (args) => ({
    props: args,
    template: `<app-radio [checked]="checked" [disabled]="disabled" [name]="name" [value]="value">Label</app-radio>`,
  }),
};
export default meta;
type Story = StoryObj<Radio>;

/** Template showing both Active states (Off + On) side by side. */
const pairTemplate = `
  <div style="display:flex; gap:24px; align-items:center;">
    <app-radio [checked]="false" name="pair">Off</app-radio>
    <app-radio [checked]="true" name="pair">On</app-radio>
  </div>
`;

// ─── DEFAULT (Enabled, interactive) ──────────────────────────────────
export const Default: Story = {
  args: { checked: false, disabled: false, name: 'demo', value: 'a' },
};

// ─── ENABLED · On ────────────────────────────────────────────────────
export const Checked: Story = {
  args: { ...Default.args, checked: true },
};

// ─── HOVER (Off + On) ────────────────────────────────────────────────
export const Hover: Story = {
  parameters: { pseudo: { hover: ['.radio__input'] } },
  render: () => ({ template: pairTemplate }),
};

// ─── FOCUS (Off + On) — mandatory (keyboard) ─────────────────────────
export const Focused: Story = {
  parameters: { pseudo: { focusVisible: ['.radio__input'] } },
  render: () => ({ template: pairTemplate }),
};

// ─── PRESSED (Off + On) ──────────────────────────────────────────────
export const Pressed: Story = {
  parameters: { pseudo: { active: ['.radio__input'] } },
  render: () => ({ template: pairTemplate }),
};

// ─── DISABLED (Off) — mandatory ──────────────────────────────────────
export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};

// ─── DISABLED · On ───────────────────────────────────────────────────
export const DisabledChecked: Story = {
  args: { ...Default.args, disabled: true, checked: true },
};

// ─── ALL STATES GRID — at-a-glance review (static states only) ───────
export const AllStates: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:auto auto; gap:16px 32px; align-items:center;">
        <app-radio [checked]="false">Enabled · Off</app-radio>
        <app-radio [checked]="true">Enabled · On</app-radio>
        <app-radio [checked]="false" [disabled]="true">Disabled · Off</app-radio>
        <app-radio [checked]="true" [disabled]="true">Disabled · On</app-radio>
      </div>
    `,
  }),
};
