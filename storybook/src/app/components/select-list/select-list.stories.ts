import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { SelectList } from './select-list';
import { SelectListItem } from '../select-list-item/select-list-item';
import { SelectListSubtitle } from '../select-list-subtitle/select-list-subtitle';

/** Lilac surround matching the Figma artboard the dropdown floats over. */
const artboard = (inner: string) =>
  `<div style="background:#c9c3e0; padding:32px; border-radius:8px; display:inline-block;">${inner}</div>`;

/**
 * SelectList — mirrors the Figma "select-list / base" component (node
 * 294:2409): the composed dropdown/menu shell — optional search header,
 * a scrollable list of rows, and an optional footer action. Rows are
 * projected `<app-select-list-item>` content, not a Figma "items" prop —
 * usage varies too much (icons, secondary text, multiSelect) for a fixed
 * data-list input to stay simple.
 */
const meta: Meta<SelectList> = {
  title: 'Molecules/SelectList',
  component: SelectList,
  decorators: [moduleMetadata({ imports: [SelectListItem] })],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=294-2409',
    },
  },
  argTypes: {
    search: { control: 'boolean', description: 'Show the search header (Figma "search")' },
    searchPlaceholder: { control: 'text', description: 'Search field placeholder' },
    footerAction: {
      control: 'inline-radio',
      options: ['none', 'add', 'delete'],
      description: 'Footer action row: none, "add" (Figma\'s own default), or a destructive "delete" (node 7971:13939\'s real "Delete Form" usage)',
    },
    footerLabel: { control: 'text', description: 'Footer action label text' },
    emptyMessage: { control: 'text', description: 'Empty-state message — when set, replaces the projected rows with a centered message' },
  },
  args: {
    search: true, searchPlaceholder: 'Search',
    footerAction: 'add', footerLabel: 'Action', emptyMessage: null,
  },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [SelectListItem] },
    template: artboard(`
      <app-select-list
        [search]="search" [searchPlaceholder]="searchPlaceholder"
        [footerAction]="footerAction" [footerLabel]="footerLabel" [emptyMessage]="emptyMessage"
      >
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
      </app-select-list>
    `),
  }),
};
export default meta;
type Story = StoryObj<SelectList>;

// ─── DEFAULT (node 294:2409 — search + 5 rows + "+ Action" footer) ────
export const Default: Story = {};

// ─── HEADER VARIANTS ───────────────────────────────────────────────────
export const NoSearch: Story = { args: { search: false } };

// ─── DESTRUCTIVE ACTIONS MENU (node 7971:13939 — a real usage: no
// search, plain rows, destructive "Delete Form" footer) ────────────────
export const ActionsMenuWithDestructiveAction: Story = {
  args: { search: false, footerAction: 'delete', footerLabel: 'Delete Form' },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [SelectListItem] },
    template: artboard(`
      <app-select-list [search]="search" [footerAction]="footerAction" [footerLabel]="footerLabel">
        <app-select-list-item>Share Form</app-select-list-item>
        <app-select-list-item>Duplicate As</app-select-list-item>
        <app-select-list-item>Edit</app-select-list-item>
      </app-select-list>
    `),
  }),
};

// ─── NO FOOTER (just header + rows) ────────────────────────────────────
export const NoFooter: Story = { args: { footerAction: 'none' } };

// ─── WITH SUBTITLE (node 8497:53426 — rows grouped by a section label) ─
export const WithSubtitle: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [SelectListItem, SelectListSubtitle] },
    template: artboard(`
      <app-select-list [search]="search" [searchPlaceholder]="searchPlaceholder" [footerAction]="footerAction" [footerLabel]="footerLabel">
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-subtitle>Subtitle</app-select-list-subtitle>
        <app-select-list-item>Action</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
      </app-select-list>
    `),
  }),
};

// ─── MULTI-SELECT LIST (rows forward their own multiSelect/secondaryText) ─
export const MultiSelectList: Story = {
  args: { footerAction: 'none' },
  render: (args) => ({
    props: { ...args, items: [
      { label: 'Design', selected: true },
      { label: 'Engineering', selected: false },
      { label: 'Product', selected: false },
    ] },
    moduleMetadata: { imports: [SelectListItem] },
    template: artboard(`
      <app-select-list [search]="search" [searchPlaceholder]="searchPlaceholder" [footerAction]="footerAction">
        @for (item of items; track item.label) {
          <app-select-list-item [multiSelect]="true" [(selected)]="item.selected">{{ item.label }}</app-select-list-item>
        }
      </app-select-list>
    `),
  }),
};

// ─── EMPTY (search yields no rows) ──────────────────────────────────────
export const Empty: Story = {
  args: { footerAction: 'none', emptyMessage: 'No results found' },
  render: (args) => ({
    props: args,
    template: artboard(`
      <app-select-list
        [search]="search" [searchPlaceholder]="searchPlaceholder" [footerAction]="footerAction"
        [emptyMessage]="emptyMessage"
      ></app-select-list>
    `),
  }),
};

// ─── EDGE CASE — long row label wraps via SelectListItem's own behavior ─
export const LongLabel: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [SelectListItem] },
    template: artboard(`
      <app-select-list [search]="search" [searchPlaceholder]="searchPlaceholder" [footerAction]="footerAction" [footerLabel]="footerLabel">
        <app-select-list-item>A surprisingly long option label that could wrap onto a second line</app-select-list-item>
        <app-select-list-item>Action</app-select-list-item>
      </app-select-list>
    `),
  }),
};
