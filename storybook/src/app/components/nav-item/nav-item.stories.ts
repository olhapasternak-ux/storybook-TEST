import type { Meta, StoryObj } from '@storybook/angular';
import { NavItem } from './nav-item';

/** Light sidebar-like surround so nav items read against their real context. */
const surface = (inner: string) => `<div style="background:var(--color-surface-level-1); padding:24px; border-radius:8px; display:inline-block; width:256px;">${inner}</div>`;

const chevronIcon = `<svg rightIcon viewBox="0 0 10 6" fill="none" width="14" height="14"><path d="M9.08 0.75 4.92 4.92 0.75 0.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const meta: Meta<NavItem> = {
  title: 'Atoms/NavItem',
  component: NavItem,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=355-1140',
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Label text' },
    showLabel: { control: 'boolean', description: 'Show the label text (Figma "label")' },
    leftIcon: { control: 'boolean', description: 'Show the leading icon slot (Figma "leftIcon")' },
    rightIcon: { control: 'boolean', description: 'Show the trailing icon slot (Figma "rightIcon")' },
    current: { control: 'boolean', description: 'Persistent active/current-page state (Figma "state=Current")' },
  },
  render: (args) => ({
    props: args,
    template: surface(`<app-nav-item [label]="label" [showLabel]="showLabel" [leftIcon]="leftIcon" [rightIcon]="rightIcon" [current]="current" style="display:block"></app-nav-item>`),
  }),
};
export default meta;
type Story = StoryObj<NavItem>;

// ─── DEFAULT (interactive) ─────────────────────────────────────────────
export const Default: Story = {
  args: { label: 'Nav item', showLabel: true, leftIcon: true, rightIcon: false, current: false },
};

// ─── STATES ──────────────────────────────────────────────────────────────
export const Hover: Story = {
  parameters: { pseudo: { hover: ['.nav-item'] } },
  render: () => ({ template: surface(`<app-nav-item label="Nav item" style="display:block"></app-nav-item>`) }),
};
export const Current: Story = {
  args: { ...Default.args, current: true },
};

// ─── WITH A REAL ICON (Figma's own leftIcon slot is a generic placeholder —
// real usage projects an actual glyph, see nav-item.ts doc) ─────────────
export const WithRealIcon: Story = {
  render: () => ({
    template: surface(`<app-nav-item label="Clients" style="display:block"></app-nav-item>`),
  }),
};
export const WithRightIcon: Story = {
  render: () => ({
    template: surface(`<app-nav-item label="Workspace" [rightIcon]="true" style="display:block">${chevronIcon}</app-nav-item>`),
  }),
};

// ─── BOOLEANS (leftIcon / label — matches Figma's booleans) ────────────
export const WithoutIcon: Story = { args: { ...Default.args, leftIcon: false } };
export const IconOnly: Story = { args: { ...Default.args, showLabel: false } };

// ─── EDGE CASE ───────────────────────────────────────────────────────────
export const LongLabel: Story = {
  args: { ...Default.args, label: 'A very long navigation item label that could wrap or overflow' },
};

// ─── ALL STATES GRID ─────────────────────────────────────────────────────
export const AllStates: Story = {
  render: () => ({
    template: surface(`
      <div style="display:flex; flex-direction:column; gap:4px;">
        <app-nav-item label="Default"></app-nav-item>
        <app-nav-item label="Current" [current]="true"></app-nav-item>
        <app-nav-item label="Icon only" [showLabel]="false"></app-nav-item>
        <app-nav-item label="Placeholder icon"></app-nav-item>
      </div>
    `),
  }),
};
