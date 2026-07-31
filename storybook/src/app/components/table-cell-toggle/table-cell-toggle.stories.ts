import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { TableCellToggle } from './table-cell-toggle';
import { Switch } from '../switch/switch';

/**
 * TableCellToggle — the on/off toggle cell for a data row. Mirrors the Figma
 * "table-cell / toggle" set (node 2871:12278): a single `Atoms/Switch` in the
 * shared cell frame. Simpler than the tag/status cells — Figma defines only
 * State = Default / Selected / Hover (no inline editing, no overlay). Square
 * by design so cells tile in a table.
 */
const meta: Meta<TableCellToggle> = {
  title: 'Atoms/TableCellToggle',
  component: TableCellToggle,
  decorators: [moduleMetadata({ imports: [Switch] })],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=2871-12278',
    },
  },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'selected'],
      description: 'Persistent state (Figma "State"; Hover is a live :hover)',
    },
    checked: { control: 'boolean', description: 'On/off state of the inner switch' },
    disabled: { control: 'boolean', description: 'Disables the inner switch' },
    align: { control: 'inline-radio', options: ['left', 'center', 'right'], description: 'Content alignment' },
  },
  args: { state: 'default', checked: true, disabled: false, align: 'left' },
  render: (args) => ({
    props: args,
    template: `
      <div style="width:80px;">
        <app-table-cell-toggle [state]="state" [checked]="checked" [disabled]="disabled" [align]="align"></app-table-cell-toggle>
      </div>
    `,
  }),
};
export default meta;
type Story = StoryObj<TableCellToggle>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
/** Default cell, switch On (Figma render). */
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
/** Selected row — purple-tint surface (Figma "Selected"). */
export const Selected: Story = { args: { state: 'selected' } };
/** Hover — grey tint (live `:hover`). */
export const Hover: Story = { parameters: { pseudo: { hover: ['.ds-table-cell-toggle'] } } };
/** Switch off. */
export const Off: Story = { args: { checked: false } };

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    moduleMetadata: { imports: [Switch] },
    template: `
      <div style="background:#c9c3e0; padding:24px; border-radius:8px; display:grid; grid-template-columns:80px auto; gap:12px 24px; align-items:center;">
        <div style="font:600 12px Inter; color:#040711;">Default</div>
        <div style="width:80px;"><app-table-cell-toggle state="default" [checked]="true"></app-table-cell-toggle></div>

        <div style="font:600 12px Inter; color:#040711;">Selected</div>
        <div style="width:80px;"><app-table-cell-toggle state="selected" [checked]="true"></app-table-cell-toggle></div>

        <div style="font:600 12px Inter; color:#040711;">Off</div>
        <div style="width:80px;"><app-table-cell-toggle state="default" [checked]="false"></app-table-cell-toggle></div>
      </div>
    `,
  }),
};
