import type { Meta, StoryObj } from '@storybook/angular';
import { SegmentedControl } from './segmented-control';

/** White surround so the control reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block; width:480px;">${inner}</div>`;

/**
 * SegmentedControl — mirrors the Figma "Segmented Control" component
 * (node 7406:36633): a row of tertiary Tabs sharing equal width, one
 * selected. Figma demos a fixed count (2/3/4) — this component generalizes
 * to any number of `items`. Every segment renders through this project's
 * own <app-tab type="tertiary">; no visual logic is duplicated here.
 */
const meta: Meta<SegmentedControl> = {
  title: 'Atoms/SegmentedControl',
  component: SegmentedControl,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=101-238',
    },
  },
  argTypes: {
    items: { control: 'object', description: 'Segment labels (Figma demoed a fixed 2/3/4 via "count"; generalized to any length here)' },
    selectedIndex: { control: 'number', description: 'Selected segment index (two-way bindable)' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Row height/typography (Figma "size" M/S)' },
    showIcons: { control: 'boolean', description: 'Show a leading icon on every segment (forwards to each Tab\'s "leftIcon" — not itself a Figma "Segmented Control" property)' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-segmented-control [items]="items" [selectedIndex]="selectedIndex" [size]="size" [showIcons]="showIcons"></app-segmented-control>`),
  }),
};
export default meta;
type Story = StoryObj<SegmentedControl>;

// ─── DEFAULT (interactive) ─────────────────────────────────────────────
export const Default: Story = { args: { items: ['Label', 'Label'], selectedIndex: 0, size: 'md', showIcons: false } };

// ─── ICONS ───────────────────────────────────────────────────────────
export const WithIcons: Story = { args: { ...Default.args, items: ['Label', 'Label', 'Label'], showIcons: true } };

// ─── COUNTS (Figma's 2/3/4 demo instances, generalized) ────────────────
export const TwoItems: Story = { args: { ...Default.args, items: ['Label', 'Label'] } };
export const ThreeItems: Story = { args: { ...Default.args, items: ['Label', 'Label', 'Label'] } };
export const FourItems: Story = { args: { ...Default.args, items: ['Label', 'Label', 'Label', 'Label'] } };
export const FiveItems: Story = { args: { ...Default.args, items: ['Label', 'Label', 'Label', 'Label', 'Label'] } };

// ─── SIZES ───────────────────────────────────────────────────────────
export const Medium: Story = { args: { ...Default.args, size: 'md' } };
export const Small: Story = { args: { ...Default.args, size: 'sm' } };

// ─── SELECTED INDEX ─────────────────────────────────────────────────
export const SecondSelected: Story = { args: { items: ['Label', 'Label', 'Label'], selectedIndex: 1, size: 'md' } };
export const LastSelected: Story = { args: { items: ['Label', 'Label', 'Label'], selectedIndex: 2, size: 'md' } };

// ─── ALL VARIANTS GRID (mirrors the Figma frame: count × size) ────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:16px;">
        <app-segmented-control [items]="['Label','Label']" size="md"></app-segmented-control>
        <app-segmented-control [items]="['Label','Label']" size="sm"></app-segmented-control>
        <app-segmented-control [items]="['Label','Label','Label']" size="md"></app-segmented-control>
        <app-segmented-control [items]="['Label','Label','Label']" size="sm"></app-segmented-control>
        <app-segmented-control [items]="['Label','Label','Label','Label']" size="md"></app-segmented-control>
        <app-segmented-control [items]="['Label','Label','Label','Label']" size="sm"></app-segmented-control>
      </div>
    `),
  }),
};
