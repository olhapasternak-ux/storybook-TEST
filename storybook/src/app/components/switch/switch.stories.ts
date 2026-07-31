import type { Meta, StoryObj } from '@storybook/angular';
import { Switch } from './switch';

/**
 * Switch — mirrors the Figma "Switch" component (node 101:245).
 * Real states: Default / Hover / Focus / Disabled × On/Off. Hover and Focus are
 * CSS interaction states shown via the pseudo-states addon. Figma defines no
 * Pressed and no Error state, so neither is invented here.
 */
const meta: Meta<Switch> = {
  title: 'Atoms/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=101-245',
    },
  },
  argTypes: {
    checked: { control: 'boolean', description: 'On/off state (Figma "On/Off")' },
    disabled: { control: 'boolean', description: 'Disables interaction' },
    name: { control: 'text', description: 'Form control name' },
    value: { control: 'text', description: 'Submitted value when on' },
  },
  render: (args) => ({
    props: args,
    template: `<app-switch [checked]="checked" [disabled]="disabled" [name]="name" [value]="value">Label</app-switch>`,
  }),
};
export default meta;
type Story = StoryObj<Switch>;

/** Both On/Off states side by side. */
const pairTemplate = `
  <div style="display:flex; gap:24px; align-items:center;">
    <app-switch [checked]="false">Off</app-switch>
    <app-switch [checked]="true">On</app-switch>
  </div>
`;

// ─── DEFAULT (interactive) ───────────────────────────────────────────
export const Default: Story = {
  args: { checked: false, disabled: false, name: 'demo', value: 'a' },
};

export const On: Story = { args: { ...Default.args, checked: true } };

// ─── HOVER / FOCUS (Off + On) ────────────────────────────────────────
export const Hover: Story = {
  parameters: { pseudo: { hover: ['.switch__input'] } },
  render: () => ({ template: pairTemplate }),
};
export const Focused: Story = {
  parameters: { pseudo: { focusVisible: ['.switch__input'] } },
  render: () => ({ template: pairTemplate }),
};

// ─── DISABLED ────────────────────────────────────────────────────────
export const Disabled: Story = { args: { ...Default.args, disabled: true } };
export const DisabledOn: Story = { args: { ...Default.args, disabled: true, checked: true } };

// ─── ALL STATES GRID ─────────────────────────────────────────────────
export const AllStates: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:auto auto; gap:16px 32px; align-items:center;">
        <app-switch [checked]="false">Off</app-switch>
        <app-switch [checked]="true">On</app-switch>
        <app-switch [checked]="false" [disabled]="true">Disabled off</app-switch>
        <app-switch [checked]="true" [disabled]="true">Disabled on</app-switch>
      </div>
    `,
  }),
};
