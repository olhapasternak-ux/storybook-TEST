import type { Meta, StoryObj } from '@storybook/angular';
import { TableHeaderCell } from './table-header-cell';

/** Grey artboard so both the grey and the new white tone read against it. */
const artboard = (inner: string) =>
  `<div style="background:#c9c3e0; padding:24px; border-radius:8px; display:inline-block;">${inner}</div>`;

/**
 * TableHeaderCell — one column-header cell for the data table. Mirrors the
 * Figma "table-head" component set (node 2891:12889): type = default /
 * action / checkbox × State = Default / Hover. `tone=white`, `align`, the
 * tri-state `sort` and `info` are documented extensions beyond that set.
 */
const meta: Meta<TableHeaderCell> = {
  title: 'Atoms/TableHeaderCell',
  component: TableHeaderCell,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=2891-12889',
    },
  },
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['default', 'action', 'checkbox'],
      description: 'Cell kind (Figma "type")',
    },
    tone: {
      control: 'inline-radio',
      options: ['grey', 'white'],
      description: 'Surface tone — grey (Figma) or the new white',
    },
    align: {
      control: 'inline-radio',
      options: ['left', 'center', 'right'],
      description: 'Content alignment (default type)',
    },
    leftIcon: { control: 'boolean', description: 'Leading icon slot (Figma "showLeftIcon")' },
    label: { control: 'boolean', description: 'Show the projected label (Figma "label")' },
    sortable: { control: 'boolean', description: 'Enable the sort control' },
    sort: {
      control: 'inline-radio',
      options: ['none', 'asc', 'desc'],
      description: 'Sort state (when sortable)',
    },
    info: { control: 'boolean', description: 'Show the info/tooltip trigger' },
    checked: { control: 'boolean', description: 'Select-all checked (checkbox type)' },
    indeterminate: { control: 'boolean', description: 'Select-all mixed (checkbox type)' },
    disabled: { control: 'boolean', description: 'Disable the cell/control' },
  },
  args: {
    type: 'default',
    tone: 'grey',
    align: 'left',
    leftIcon: true,
    label: true,
    sortable: true,
    sort: 'none',
    info: false,
    checked: false,
    indeterminate: false,
    disabled: false,
  },
  render: (args, { updateArgs }) => ({
    props: {
      ...args,
      onSortChange: (sort: string) => updateArgs?.({ sort }),
      onCheckedChange: (checked: boolean) => updateArgs?.({ checked }),
    },
    template: artboard(`
      <div style="width:242px;">
        <app-table-header-cell
          [type]="type" [tone]="tone" [align]="align"
          [leftIcon]="leftIcon" [label]="label"
          [sortable]="sortable" [sort]="sort" (sortChange)="onSortChange($event)"
          [info]="info" [disabled]="disabled"
          [checked]="checked" (checkedChange)="onCheckedChange($event)"
          [indeterminate]="indeterminate"
        >Name</app-table-header-cell>
      </div>
    `),
  }),
};
export default meta;
type Story = StoryObj<TableHeaderCell>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
export const Hover: Story = { parameters: { pseudo: { hover: ['.table-header-cell'] } } };
export const Disabled: Story = { args: { disabled: true } };

// ─── SORT STATES ───────────────────────────────────────────────────────
export const SortNone: Story = { args: { sort: 'none' } };
export const SortAscending: Story = { args: { sort: 'asc' } };
export const SortDescending: Story = { args: { sort: 'desc' } };

// ─── TYPES ─────────────────────────────────────────────────────────────
export const ActionHeader: Story = { args: { type: 'action' } };
export const CheckboxHeader: Story = { args: { type: 'checkbox' } };
export const CheckboxHeaderChecked: Story = { args: { type: 'checkbox', checked: true } };
export const CheckboxHeaderIndeterminate: Story = { args: { type: 'checkbox', indeterminate: true } };

// ─── TONE ──────────────────────────────────────────────────────────────
export const WhiteTone: Story = { args: { tone: 'white' } };

// ─── ALIGNMENT ─────────────────────────────────────────────────────────
export const AlignRight: Story = { args: { align: 'right', leftIcon: false } };
export const AlignCenter: Story = { args: { align: 'center', leftIcon: false } };

// ─── SLOTS ─────────────────────────────────────────────────────────────
export const WithInfo: Story = { args: { info: true } };
export const NoLeftIcon: Story = { args: { leftIcon: false } };
export const LabelOnly: Story = { args: { leftIcon: false, sortable: false } };

// ─── EDGE CASE (long label truncates) ──────────────────────────────────
export const LongLabel: Story = {
  render: () => ({
    template: artboard(`
      <div style="width:200px;">
        <app-table-header-cell [sortable]="true">A surprisingly long column title that must truncate</app-table-header-cell>
      </div>
    `),
  }),
};

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="background:#c9c3e0; padding:24px; border-radius:8px; display:flex; flex-direction:column; gap:24px;">
        <div>
          <div style="font:600 12px Inter; color:#040711; margin-bottom:8px;">Grey tone — a full header row</div>
          <div style="display:flex; width:520px; border-radius:8px 8px 0 0; overflow:hidden;">
            <app-table-header-cell type="checkbox" />
            <app-table-header-cell [sortable]="true" [sort]="'desc'" [leftIcon]="false" style="flex:1">Name</app-table-header-cell>
            <app-table-header-cell [sortable]="true" [leftIcon]="false" [info]="true" style="flex:1">Amount</app-table-header-cell>
            <app-table-header-cell type="action" />
          </div>
        </div>
        <div>
          <div style="font:600 12px Inter; color:#040711; margin-bottom:8px;">White tone</div>
          <div style="display:flex; width:520px; border-radius:8px 8px 0 0; overflow:hidden;">
            <app-table-header-cell tone="white" type="checkbox" />
            <app-table-header-cell tone="white" [sortable]="true" [sort]="'asc'" [leftIcon]="false" style="flex:1">Name</app-table-header-cell>
            <app-table-header-cell tone="white" [sortable]="true" [leftIcon]="false" align="right" style="flex:1">Amount</app-table-header-cell>
            <app-table-header-cell tone="white" type="action" />
          </div>
        </div>
        <div>
          <div style="font:600 12px Inter; color:#040711; margin-bottom:8px;">Sort states</div>
          <div style="display:flex; flex-direction:column; gap:4px; width:242px;">
            <app-table-header-cell [sortable]="true" [sort]="'none'" [leftIcon]="false">None</app-table-header-cell>
            <app-table-header-cell [sortable]="true" [sort]="'asc'" [leftIcon]="false">Ascending</app-table-header-cell>
            <app-table-header-cell [sortable]="true" [sort]="'desc'" [leftIcon]="false">Descending</app-table-header-cell>
            <app-table-header-cell [sortable]="false" [leftIcon]="false">Not sortable</app-table-header-cell>
            <app-table-header-cell [sortable]="true" [disabled]="true" [leftIcon]="false">Disabled</app-table-header-cell>
          </div>
        </div>
      </div>
    `,
  }),
};
