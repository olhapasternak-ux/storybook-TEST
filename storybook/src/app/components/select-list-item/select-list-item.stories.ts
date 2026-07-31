import type { Meta, StoryObj } from '@storybook/angular';
import { SelectListItem } from './select-list-item';

/** White surround so the row reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:8px; border-radius:8px; display:inline-block; width:366px;">${inner}</div>`;

/**
 * SelectListItem — mirrors the Figma "select-list-item / base" component
 * (node 294:2138): a single option row for select/dropdown/listbox menus.
 * Real properties: leftIcon, rightIcon, multiSelect, secondaryText (all
 * four booleans implemented) × state (Default/Hover/Current/Disabled).
 * Hover is a CSS pseudo-state; current/disabled/selected are persistent props.
 */
const meta: Meta<SelectListItem> = {
  title: 'Atoms/SelectListItem',
  component: SelectListItem,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=294-2138',
    },
  },
  argTypes: {
    leftIcon: { control: 'boolean', description: 'Show the leading icon (Figma "leftIcon")' },
    rightIcon: { control: 'boolean', description: 'Show the trailing chevron (Figma "rightIcon")' },
    multiSelect: { control: 'boolean', description: 'Show the leading checkbox (Figma "multiSelect")' },
    selected: { control: 'boolean', description: 'Checkbox checked state, when multiSelect is shown' },
    secondaryText: { control: 'boolean', description: 'Show a second line of supporting text (Figma "secondaryText")' },
    secondaryCaption: { control: 'text', description: 'Supporting text content' },
    current: { control: 'boolean', description: 'Persistent highlight for the active row (Figma "state=current")' },
    disabled: { control: 'boolean', description: 'Disables the row (Figma "state=Disabled")' },
  },
  args: {
    leftIcon: true, rightIcon: false, multiSelect: false, selected: false,
    secondaryText: false, secondaryCaption: 'Supporting text', current: false, disabled: false,
  },
  render: (args, { updateArgs }) => ({
    props: { ...args, onSelectedChange: (selected: boolean) => updateArgs?.({ selected }) },
    template: white(`
      <app-select-list-item
        [leftIcon]="leftIcon" [rightIcon]="rightIcon" [multiSelect]="multiSelect"
        [selected]="selected" (selectedChange)="onSelectedChange($event)"
        [secondaryText]="secondaryText" [secondaryCaption]="secondaryCaption"
        [current]="current" [disabled]="disabled"
      >Action</app-select-list-item>
    `),
  }),
};
export default meta;
type Story = StoryObj<SelectListItem>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
export const Hover: Story = { parameters: { pseudo: { hover: ['.select-list-item'] } } };
export const Current: Story = { args: { current: true } };
export const Disabled: Story = { args: { disabled: true } };

// ─── SLOTS ─────────────────────────────────────────────────────────────
export const WithRightIcon: Story = { args: { rightIcon: true } };
export const WithSecondaryText: Story = { args: { secondaryText: true } };
export const MultiSelect: Story = { args: { multiSelect: true } };
export const MultiSelectChecked: Story = { args: { multiSelect: true, selected: true } };
export const NoLeftIcon: Story = { args: { leftIcon: false } };

// ─── EDGE CASES ────────────────────────────────────────────────────────
export const LongLabel: Story = {
  render: () => ({
    template: white(`<app-select-list-item [secondaryText]="true" secondaryCaption="A correspondingly long supporting line to check wrapping behavior">A surprisingly long option label that could wrap onto a second line</app-select-list-item>`),
  }),
};

// ─── INTERACTION (multi-select list, click a row or its checkbox) ─────
export const MultiSelectList: Story = {
  render: () => ({
    props: {
      items: [
        { label: 'Design', selected: true },
        { label: 'Engineering', selected: false },
        { label: 'Product', selected: false },
      ],
    },
    template: `
      <div style="background:#ffffff; padding:8px; border-radius:8px; display:inline-block; width:366px;">
        @for (item of items; track item.label) {
          <app-select-list-item [multiSelect]="true" [(selected)]="item.selected">{{ item.label }}</app-select-list-item>
        }
      </div>
    `,
  }),
};

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:4px;">
        <app-select-list-item>Default</app-select-list-item>
        <app-select-list-item [current]="true">Current</app-select-list-item>
        <app-select-list-item [disabled]="true">Disabled</app-select-list-item>
        <app-select-list-item [rightIcon]="true">With submenu</app-select-list-item>
        <app-select-list-item [secondaryText]="true">With supporting text</app-select-list-item>
        <app-select-list-item [multiSelect]="true">Unchecked</app-select-list-item>
        <app-select-list-item [multiSelect]="true" [selected]="true">Checked</app-select-list-item>
        <app-select-list-item [leftIcon]="false">No leading icon</app-select-list-item>
      </div>
    `),
  }),
};
