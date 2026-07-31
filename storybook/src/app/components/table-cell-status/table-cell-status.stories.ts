import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { TableCellStatus } from './table-cell-status';
import { Tag } from '../tag/tag';

/** A single status tag (blue, with the leading dot) — the Figma "table-cell / status" content. */
const statusTag = `<app-tag status="blue">Tag_name</app-tag>`;

/**
 * TableCellStatus — the status-tag cell for a data row. Mirrors the Figma
 * "table-cell / status" set (node 2899:16897): a single `Atoms/Tag`
 * (`status="blue"`, with the leading dot). Shares the exact same cell frame
 * as `TableCellTags` (State = Default / Selected / Hover / Editing, Type =
 * Regular / Inline editing, plus the empty state); only the content differs.
 * Square by design so cells tile in a table.
 */
const meta: Meta<TableCellStatus> = {
  title: 'Atoms/TableCellStatus',
  component: TableCellStatus,
  decorators: [moduleMetadata({ imports: [Tag] })],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=2899-16897',
    },
  },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'selected', 'editing'],
      description: 'Persistent state (Figma "State"; Hover is a live :hover)',
    },
    editable: { control: 'boolean', description: 'Figma Type = "Inline editing" (enables the editing state)' },
    align: { control: 'inline-radio', options: ['left', 'center', 'right'], description: 'Content alignment' },
    empty: { control: 'boolean', description: 'Empty state — "-" placeholder in disabled colour' },
  },
  args: { state: 'default', editable: false, align: 'left', empty: false },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [Tag] },
    template: `
      <div style="width:206px;">
        <app-table-cell-status [state]="state" [editable]="editable" [align]="align" [empty]="empty">${statusTag}</app-table-cell-status>
      </div>
    `,
  }),
};
export default meta;
type Story = StoryObj<TableCellStatus>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
export const Selected: Story = { args: { state: 'selected' } };
/** Regular (inline off): hover is just the grey tint — no overlay. */
export const Hover: Story = { parameters: { pseudo: { hover: ['.ds-table-cell-status'] } } };
/** Inline editing (inline on): hover reveals the rounded inset overlay. */
export const EditableHover: Story = { args: { editable: true }, parameters: { pseudo: { hover: ['.ds-table-cell-status'] } } };
export const Editing: Story = { args: { state: 'editing', editable: true } };

// ─── EMPTY ─────────────────────────────────────────────────────────────
/** Empty state — a "-" placeholder in disabled colour. */
export const Empty: Story = {
  args: { empty: true },
  render: (args) => ({
    props: args,
    template: `<div style="width:206px;"><app-table-cell-status [state]="state" [editable]="editable" [align]="align" [empty]="empty"></app-table-cell-status></div>`,
  }),
};

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    moduleMetadata: { imports: [Tag] },
    template: `
      <div style="background:#c9c3e0; padding:24px; border-radius:8px; display:grid; grid-template-columns:80px auto auto; gap:12px 24px; align-items:center;">
        <div></div>
        <div style="font:600 12px Inter; color:#040711;">Regular</div>
        <div style="font:600 12px Inter; color:#040711;">Inline editing</div>

        <div style="font:600 12px Inter; color:#040711;">Default</div>
        <div style="width:206px;"><app-table-cell-status state="default">${statusTag}</app-table-cell-status></div>
        <div style="width:206px;"><app-table-cell-status state="default" [editable]="true">${statusTag}</app-table-cell-status></div>

        <div style="font:600 12px Inter; color:#040711;">Selected</div>
        <div style="width:206px;"><app-table-cell-status state="selected">${statusTag}</app-table-cell-status></div>
        <div style="width:206px;"><app-table-cell-status state="selected" [editable]="true">${statusTag}</app-table-cell-status></div>

        <div style="font:600 12px Inter; color:#040711;">Editing</div>
        <div style="font:400 13px Inter; color:#656975;">— (Regular has no editing)</div>
        <div style="width:206px;"><app-table-cell-status state="editing" [editable]="true">${statusTag}</app-table-cell-status></div>
      </div>
    `,
  }),
};
