import type { Meta, StoryObj } from '@storybook/angular';
import { TableCellText } from './table-cell-text';

/**
 * TableCellText — the "text + icons + badge" content cell for a data row.
 * Mirrors the Figma "table-cell / text + icons + badge" set (node
 * 2861:14117): an optional leading icon, a text label, an optional trailing
 * icon, and an optional neutral count badge — each toggled by its own Figma
 * boolean (`showLeftIcon`, `showLabel`, `showRightIcon`, `showBadge`).
 *
 * Reuses {@link TableCellTags}' cell frame verbatim: State = Default /
 * Selected / Hover / Editing, Type = Regular / Inline editing, plus the
 * empty state. Square by design so cells tile in a table. The icon slots
 * render the design system's placeholder square (as in TableHeaderCell) and
 * can be overridden with a real glyph via `[leftIcon]` / `[rightIcon]`.
 */
const meta: Meta<TableCellText> = {
  title: 'Atoms/TableCellText',
  component: TableCellText,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=2861-14117',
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
    empty: { control: 'boolean', description: 'Empty state — "-" placeholder (Figma "table-cell / empty")' },
    showAvatar: { control: 'boolean', description: 'Figma "Avatar" — leading avatar (smallest, xs 24px)' },
    showLeftIcon: { control: 'boolean', description: 'Figma "Left icon"' },
    showLabel: { control: 'boolean', description: 'Figma "Label"' },
    showRightIcon: { control: 'boolean', description: 'Figma "Right icon"' },
    showBadge: { control: 'boolean', description: 'Figma "Badge count"' },
    label: { control: 'text', description: 'Label text' },
    badge: { control: 'text', description: 'Badge count text' },
  },
  args: {
    state: 'default',
    editable: false,
    align: 'left',
    empty: false,
    showAvatar: false,
    showLeftIcon: true,
    showLabel: true,
    showRightIcon: true,
    showBadge: true,
    label: 'table-cell',
    badge: '2',
    avatarInitials: 'JD',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width:206px;">
        <app-table-cell-text
          [state]="state" [editable]="editable" [align]="align" [empty]="empty"
          [showAvatar]="showAvatar" [showLeftIcon]="showLeftIcon" [showLabel]="showLabel" [showRightIcon]="showRightIcon" [showBadge]="showBadge"
          [label]="label" [badge]="badge" [avatarInitials]="avatarInitials"
        ></app-table-cell-text>
      </div>
    `,
  }),
};
export default meta;
type Story = StoryObj<TableCellText>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
export const Selected: Story = { args: { state: 'selected' } };
/** Regular (inline off): hover is just the grey tint — no overlay. */
export const Hover: Story = { parameters: { pseudo: { hover: ['.ds-table-cell-text'] } } };
/** Inline editing (inline on): hover reveals the rounded inset overlay. */
export const EditableHover: Story = { args: { editable: true }, parameters: { pseudo: { hover: ['.ds-table-cell-text'] } } };
export const Editing: Story = { args: { state: 'editing', editable: true } };

// ─── CONTENT TOGGLES (Figma booleans) ──────────────────────────────────
/** Label only — every icon/badge boolean off. */
export const LabelOnly: Story = { args: { showLeftIcon: false, showRightIcon: false, showBadge: false } };
/** Label + leading icon. */
export const IconAndLabel: Story = { args: { showRightIcon: false, showBadge: false } };
/** Label + badge, no icons. */
export const LabelAndBadge: Story = { args: { showLeftIcon: false, showRightIcon: false } };

// ─── AVATAR (Figma "Avatar" boolean — the "assigned agent" column) ──────
/**
 * Leading avatar + name — the "assigned agent" table column. Uses the
 * smallest avatar (`xs`, 24px); no icons/badge, just avatar + label.
 */
export const WithAvatar: Story = {
  args: { showAvatar: true, showLeftIcon: false, showRightIcon: false, showBadge: false, label: 'John Doe', avatarInitials: 'JD' },
};

// ─── EMPTY ─────────────────────────────────────────────────────────────
/** Empty state — a "-" placeholder in disabled colour (Figma "table-cell / empty"). */
export const Empty: Story = { args: { empty: true } };

// ─── REAL ICONS (projected, overriding the placeholder) ─────────────────
/**
 * The icon slots are swappable — project a real glyph via `[leftIcon]` /
 * `[rightIcon]` and it replaces the placeholder square, inheriting the
 * slot's `currentColor`.
 */
export const ProjectedIcons: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="width:206px;">
        <app-table-cell-text [showBadge]="false" label="Documents">
          <svg leftIcon class="w-4 h-4" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 11.3333V9C8 9 8 7.57789 8 6.66667M8 14.6667C9.84093 14.6667 11.5076 13.9205 12.714 12.714C13.9205 11.5076 14.6667 9.84093 14.6667 8C14.6667 6.15907 13.9205 4.4924 12.714 3.28595C11.5076 2.07953 9.84093 1.33333 8 1.33333C6.15907 1.33333 4.4924 2.07953 3.28595 3.28595C2.07953 4.4924 1.33333 6.15907 1.33333 8C1.33333 9.84093 2.07953 11.5076 3.28595 12.714C4.4924 13.9205 6.15907 14.6667 8 14.6667Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M8.01831 4.33333H8" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" />
          </svg>
        </app-table-cell-text>
      </div>
    `,
  }),
};

// ─── ALL VARIANTS GRID (mirrors the Figma frame: State × Type) ──────────
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="background:#c9c3e0; padding:24px; border-radius:8px; display:grid; grid-template-columns:80px auto auto; gap:12px 24px; align-items:center;">
        <div></div>
        <div style="font:600 12px Inter; color:#040711;">Regular</div>
        <div style="font:600 12px Inter; color:#040711;">Inline editing</div>

        <div style="font:600 12px Inter; color:#040711;">Default</div>
        <div style="width:206px;"><app-table-cell-text state="default"></app-table-cell-text></div>
        <div style="width:206px;"><app-table-cell-text state="default" [editable]="true"></app-table-cell-text></div>

        <div style="font:600 12px Inter; color:#040711;">Selected</div>
        <div style="width:206px;"><app-table-cell-text state="selected"></app-table-cell-text></div>
        <div style="width:206px;"><app-table-cell-text state="selected" [editable]="true"></app-table-cell-text></div>

        <div style="font:600 12px Inter; color:#040711;">Editing</div>
        <div style="font:400 13px Inter; color:#656975;">— (Regular has no editing)</div>
        <div style="width:206px;"><app-table-cell-text state="editing" [editable]="true"></app-table-cell-text></div>
      </div>
    `,
  }),
};
