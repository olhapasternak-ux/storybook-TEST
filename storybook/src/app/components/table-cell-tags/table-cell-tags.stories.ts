import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { TableCellTags } from './table-cell-tags';
import { Tag } from '../tag/tag';

/** A row of neutral tags + overflow, the Figma "table-cell / tag" content. */
const tagRow = `
  <app-tag status="gray" [icon]="false">Tag</app-tag>
  <app-tag status="gray" [icon]="false">Tag</app-tag>
  <app-tag status="gray" [icon]="false">Tag</app-tag>
  <app-tag status="gray" [icon]="false">Tag</app-tag>
  <app-tag status="gray" [icon]="false">Tag</app-tag>
  <app-tag status="gray" [icon]="false">+1</app-tag>
`;

/**
 * TableCellTags — the tag-content cell for a data row. Mirrors the Figma
 * "table-cell / tag" set (node 2871:12306): a row of neutral `Atoms/Tag`
 * chips (`status="gray"`, `icon=false`) + overflow. First of several
 * per-content-type cell components; all share the same cell frame
 * (State = Default / Selected / Hover / Editing, Type = Regular / Inline
 * editing, plus the empty state). Square by design so cells tile in a table.
 */
const meta: Meta<TableCellTags> = {
  title: 'Atoms/TableCellTags',
  component: TableCellTags,
  decorators: [moduleMetadata({ imports: [Tag] })],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=2871-12306',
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
    empty: { control: 'boolean', description: 'Empty state — "-" placeholder in disabled colour (Figma "table-cell / empty")' },
  },
  args: { state: 'default', editable: false, align: 'left', empty: false },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [Tag] },
    template: `
      <div style="width:400px;">
        <app-table-cell-tags [state]="state" [editable]="editable" [align]="align" [empty]="empty">${tagRow}</app-table-cell-tags>
      </div>
    `,
  }),
};
export default meta;
type Story = StoryObj<TableCellTags>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
export const Selected: Story = { args: { state: 'selected' } };
/** Regular (inline off): hover is just the grey tint — no overlay. */
export const Hover: Story = { parameters: { pseudo: { hover: ['.ds-table-cell-tags'] } } };
/** Inline editing (inline on): hover reveals the rounded inset overlay. */
export const EditableHover: Story = { args: { editable: true }, parameters: { pseudo: { hover: ['.ds-table-cell-tags'] } } };
export const Editing: Story = { args: { state: 'editing', editable: true } };

// ─── EMPTY ─────────────────────────────────────────────────────────────
/** Empty state — a "-" placeholder in disabled colour (Figma "table-cell / empty"). */
export const Empty: Story = {
  args: { empty: true },
  render: (args) => ({
    props: args,
    template: `<div style="width:400px;"><app-table-cell-tags [state]="state" [editable]="editable" [align]="align" [empty]="empty"></app-table-cell-tags></div>`,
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
        <div style="width:400px;"><app-table-cell-tags state="default">${tagRow}</app-table-cell-tags></div>
        <div style="width:400px;"><app-table-cell-tags state="default" [editable]="true">${tagRow}</app-table-cell-tags></div>

        <div style="font:600 12px Inter; color:#040711;">Selected</div>
        <div style="width:400px;"><app-table-cell-tags state="selected">${tagRow}</app-table-cell-tags></div>
        <div style="width:400px;"><app-table-cell-tags state="selected" [editable]="true">${tagRow}</app-table-cell-tags></div>

        <div style="font:600 12px Inter; color:#040711;">Editing</div>
        <div style="font:400 13px Inter; color:#656975;">— (Regular has no editing)</div>
        <div style="width:400px;"><app-table-cell-tags state="editing" [editable]="true">${tagRow}</app-table-cell-tags></div>
      </div>
    `,
  }),
};
