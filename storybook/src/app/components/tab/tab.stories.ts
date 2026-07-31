import type { Meta, StoryObj } from '@storybook/angular';
import { Tab } from './tab';

/** White surround so tabs read against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block">${inner}</div>`;

/**
 * Tab — mirrors the Figma "Tab" component (node 427:3691). Real variants:
 * type (Outline/Secondary/tertiary/Selector) × state (Default/Hover/Focused/
 * Selected/Disabled) — all 20 combinations exist in Figma, plus leftIcon /
 * name (label) / counter booleans. Hover/Focused are CSS interaction states
 * (pseudo-states addon); selected/disabled are real props. The counter reuses
 * <app-icon-badge> for Secondary/tertiary, and Figma's "BadgeCount" (a private
 * fragment — no other consumer yet) for Outline/Selector.
 */
const meta: Meta<Tab> = {
  title: 'Atoms/Tab',
  component: Tab,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=427-3691',
    },
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['outline', 'secondary', 'tertiary', 'selector'], description: 'Visual style (Figma "type")' },
    selected: { control: 'boolean', description: 'Persistent selected state (Figma "state=Selected")' },
    disabled: { control: 'boolean', description: 'Disables the tab (Figma "state=Disabled")' },
    leftIcon: { control: 'boolean', description: 'Show the leading icon (Figma "leftIcon")' },
    showLabel: { control: 'boolean', description: 'Show the label text (Figma "name")' },
    counter: { control: 'boolean', description: 'Show the counter/badge (Figma "counter")' },
    label: { control: 'text', description: 'Label text (Figma "text")' },
    count: { control: 'text', description: 'Counter value' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-tab [type]="type" [selected]="selected" [disabled]="disabled" [leftIcon]="leftIcon" [showLabel]="showLabel" [label]="label" [counter]="counter" [count]="count"></app-tab>`),
  }),
};
export default meta;
type Story = StoryObj<Tab>;

// ─── DEFAULT (interactive) ─────────────────────────────────────────────
export const Default: Story = {
  args: { type: 'outline', selected: false, disabled: false, leftIcon: true, showLabel: true, label: 'Name', counter: true, count: 1 },
};

// ─── TYPES ──────────────────────────────────────────────────────────────
export const Outline: Story = { args: { ...Default.args, type: 'outline' } };
export const Secondary: Story = { args: { ...Default.args, type: 'secondary' } };
export const Tertiary: Story = { args: { ...Default.args, type: 'tertiary' } };
export const Selector: Story = { args: { ...Default.args, type: 'selector' } };

// ─── BOOLEANS (leftIcon / name / counter — matches Figma's booleans) ───
export const WithoutIcon: Story = { args: { ...Default.args, leftIcon: false } };
export const WithoutLabel: Story = { args: { ...Default.args, showLabel: false } };
export const WithoutCounter: Story = { args: { ...Default.args, counter: false } };
export const IconOnly: Story = { args: { ...Default.args, showLabel: false, counter: false } };
export const AllBooleansGrid: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center; flex-wrap:wrap;">
        <app-tab [leftIcon]="true" [showLabel]="true" [counter]="true"></app-tab>
        <app-tab [leftIcon]="false" [showLabel]="true" [counter]="true"></app-tab>
        <app-tab [leftIcon]="true" [showLabel]="false" [counter]="true"></app-tab>
        <app-tab [leftIcon]="true" [showLabel]="true" [counter]="false"></app-tab>
        <app-tab [leftIcon]="false" [showLabel]="false" [counter]="true"></app-tab>
      </div>
    `),
  }),
};

// ─── INTERACTION STATES (per type — Hover/Focused visuals differ by type,
// see the Tertiary-hover-black and Secondary-selected-purple quirks) ────
export const Hover: Story = {
  parameters: { pseudo: { hover: ['.tab'] } },
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-tab type="outline"></app-tab>
        <app-tab type="secondary"></app-tab>
        <app-tab type="tertiary"></app-tab>
        <app-tab type="selector"></app-tab>
      </div>
    `),
  }),
};
export const Focused: Story = {
  parameters: { pseudo: { focusVisible: ['.tab'] } },
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-tab type="outline"></app-tab>
        <app-tab type="secondary"></app-tab>
        <app-tab type="tertiary"></app-tab>
        <app-tab type="selector"></app-tab>
      </div>
    `),
  }),
};
export const Selected: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-tab type="outline" [selected]="true"></app-tab>
        <app-tab type="secondary" [selected]="true"></app-tab>
        <app-tab type="tertiary" [selected]="true"></app-tab>
        <app-tab type="selector" [selected]="true"></app-tab>
      </div>
    `),
  }),
};
export const Disabled: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-tab type="outline" [disabled]="true"></app-tab>
        <app-tab type="secondary" [disabled]="true"></app-tab>
        <app-tab type="tertiary" [disabled]="true"></app-tab>
        <app-tab type="selector" [disabled]="true"></app-tab>
      </div>
    `),
  }),
};

// ─── ALL STATES GRID (mirrors the Figma frame: type × state, real props
// only — Hover/Focused are separate pseudo-state stories above) ───────
export const AllStates: Story = {
  render: () => ({
    template: white(`
      <div style="display:grid; grid-template-columns:repeat(4, auto); gap:16px 24px; align-items:center;">
        <app-tab type="outline"></app-tab>
        <app-tab type="secondary"></app-tab>
        <app-tab type="tertiary"></app-tab>
        <app-tab type="selector"></app-tab>
        <app-tab type="outline" [selected]="true"></app-tab>
        <app-tab type="secondary" [selected]="true"></app-tab>
        <app-tab type="tertiary" [selected]="true"></app-tab>
        <app-tab type="selector" [selected]="true"></app-tab>
        <app-tab type="outline" [disabled]="true"></app-tab>
        <app-tab type="secondary" [disabled]="true"></app-tab>
        <app-tab type="tertiary" [disabled]="true"></app-tab>
        <app-tab type="selector" [disabled]="true"></app-tab>
      </div>
    `),
  }),
};
