import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { TableCellCheckbox } from './table-cell-checkbox';
import { Checkbox } from '../checkbox/checkbox';

/**
 * TableCellCheckbox — the row-select checkbox cell for a data row. Mirrors
 * the Figma "table-cell / checkbox" set (node 474:3805): a single
 * `Atoms/Checkbox` in the shared cell frame. Simpler than the tag/status
 * cells — Figma defines only State = Default / Selected / Hover (no inline
 * editing, no overlay). Square by design so cells tile in a table.
 */
const meta: Meta<TableCellCheckbox> = {
  title: 'Atoms/TableCellCheckbox',
  component: TableCellCheckbox,
  decorators: [moduleMetadata({ imports: [Checkbox] })],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=474-3805',
    },
  },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'selected'],
      description: 'Persistent state (Figma "State"; Hover is a live :hover)',
    },
    checked: { control: 'boolean', description: 'Checked state of the inner checkbox' },
    indeterminate: { control: 'boolean', description: 'Mixed state of the inner checkbox' },
    disabled: { control: 'boolean', description: 'Disables the inner checkbox' },
    align: { control: 'inline-radio', options: ['left', 'center', 'right'], description: 'Content alignment' },
  },
  args: { state: 'default', checked: false, indeterminate: false, disabled: false, align: 'center' },
  render: (args) => ({
    props: args,
    template: `
      <div style="display:inline-block;">
        <app-table-cell-checkbox [state]="state" [checked]="checked" [indeterminate]="indeterminate" [disabled]="disabled" [align]="align"></app-table-cell-checkbox>
      </div>
    `,
  }),
};
export default meta;
type Story = StoryObj<TableCellCheckbox>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
/** Selected row — purple-tint surface + checked box (Figma "Selected"). */
export const Selected: Story = { args: { state: 'selected', checked: true } };
/** Hover — grey tint (live `:hover`). */
export const Hover: Story = { parameters: { pseudo: { hover: ['.ds-table-cell-checkbox'] } } };
/** "Select all" header pattern — the mixed/indeterminate box. */
export const Indeterminate: Story = { args: { indeterminate: true } };

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    moduleMetadata: { imports: [Checkbox] },
    template: `
      <div style="background:#c9c3e0; padding:24px; border-radius:8px; display:grid; grid-template-columns:80px auto; gap:12px 24px; align-items:center;">
        <div style="font:600 12px Inter; color:#040711;">Default</div>
        <div style="display:inline-block;"><app-table-cell-checkbox state="default"></app-table-cell-checkbox></div>

        <div style="font:600 12px Inter; color:#040711;">Selected</div>
        <div style="display:inline-block;"><app-table-cell-checkbox state="selected" [checked]="true"></app-table-cell-checkbox></div>

        <div style="font:600 12px Inter; color:#040711;">Indeterminate</div>
        <div style="display:inline-block;"><app-table-cell-checkbox [indeterminate]="true"></app-table-cell-checkbox></div>
      </div>
    `,
  }),
};
