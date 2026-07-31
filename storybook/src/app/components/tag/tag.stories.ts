import type { Meta, StoryObj } from '@storybook/angular';
import { Tag } from './tag';

/** White surround so tags read against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block">${inner}</div>`;

/**
 * Tag — mirrors the Figma "Tag" component (node 726:9268). Real variants:
 * status (blue/purple/yellow/green/red/gray/light-gray/white) × type
 * (Weak/Solid) × size (Default/small), plus icon/dropdown booleans.
 * Figma-confirmed gap: `white` has no Solid variant — requesting it falls
 * back to Weak rather than fabricating one. Figma also defines an "ai"
 * status (gradient text, Weak-only) — dropped per team decision. The icon
 * is the same status dot at both sizes (Figma swaps to a different outline
 * glyph at size=small — unified here per team decision). Static indicator,
 * no interactive states.
 */
const meta: Meta<Tag> = {
  title: 'Atoms/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=726-9268',
    },
  },
  argTypes: {
    status: { control: 'select', options: ['blue', 'purple', 'yellow', 'green', 'red', 'gray', 'light-gray', 'white'], description: 'Semantic color (Figma "status")' },
    type: { control: 'inline-radio', options: ['weak', 'solid'], description: 'Weak = tinted bg, Solid = filled bg + white text (Figma "type"). No Solid for white.' },
    size: { control: 'inline-radio', options: ['default', 'small'], description: 'Figma "size"' },
    icon: { control: 'boolean', description: 'Show the leading icon (Figma "icon")' },
    dropdown: { control: 'boolean', description: 'Show the trailing dropdown chevron (Figma "dropdown")' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-tag [status]="status" [type]="type" [size]="size" [icon]="icon" [dropdown]="dropdown">Tag_name</app-tag>`),
  }),
};
export default meta;
type Story = StoryObj<Tag>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = { args: { status: 'blue', type: 'weak', size: 'default', icon: true, dropdown: false } };

// ─── TYPES ─────────────────────────────────────────────────────────────
export const Weak: Story = { args: { ...Default.args, type: 'weak' } };
export const Solid: Story = { args: { ...Default.args, status: 'purple', type: 'solid' } };

// ─── SIZES ─────────────────────────────────────────────────────────────
export const SizeDefault: Story = { args: { ...Default.args, size: 'default' } };
export const SizeSmall: Story = { args: { ...Default.args, size: 'small' } };

// ─── DROPDOWN ────────────────────────────────────────────────────────────
export const WithDropdown: Story = { args: { ...Default.args, dropdown: true } };
export const WithoutIcon: Story = { args: { ...Default.args, icon: false } };

// ─── ALL STATUSES × TYPES × SIZES (mirrors the Figma frame) ───────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:grid; grid-template-columns:repeat(4, auto); gap:12px 24px; align-items:center;">
        <app-tag status="blue" type="weak" size="default">Tag_name</app-tag>
        <app-tag status="blue" type="solid" size="default">Tag_name</app-tag>
        <app-tag status="blue" type="weak" size="small">Tag_name</app-tag>
        <app-tag status="blue" type="solid" size="small">Tag_name</app-tag>

        <app-tag status="purple" type="weak" size="default">Tag_name</app-tag>
        <app-tag status="purple" type="solid" size="default">Tag_name</app-tag>
        <app-tag status="purple" type="weak" size="small">Tag_name</app-tag>
        <app-tag status="purple" type="solid" size="small">Tag_name</app-tag>

        <app-tag status="yellow" type="weak" size="default">Tag_name</app-tag>
        <app-tag status="yellow" type="solid" size="default">Tag_name</app-tag>
        <app-tag status="yellow" type="weak" size="small">Tag_name</app-tag>
        <app-tag status="yellow" type="solid" size="small">Tag_name</app-tag>

        <app-tag status="green" type="weak" size="default">Tag_name</app-tag>
        <app-tag status="green" type="solid" size="default">Tag_name</app-tag>
        <app-tag status="green" type="weak" size="small">Tag_name</app-tag>
        <app-tag status="green" type="solid" size="small">Tag_name</app-tag>

        <app-tag status="red" type="weak" size="default">Tag_name</app-tag>
        <app-tag status="red" type="solid" size="default">Tag_name</app-tag>
        <app-tag status="red" type="weak" size="small">Tag_name</app-tag>
        <app-tag status="red" type="solid" size="small">Tag_name</app-tag>

        <app-tag status="gray" type="weak" size="default">Tag_name</app-tag>
        <app-tag status="gray" type="solid" size="default">Tag_name</app-tag>
        <app-tag status="gray" type="weak" size="small">Tag_name</app-tag>
        <app-tag status="gray" type="solid" size="small">Tag_name</app-tag>

        <app-tag status="light-gray" type="weak" size="default">Tag_name</app-tag>
        <app-tag status="light-gray" type="solid" size="default">Tag_name</app-tag>
        <app-tag status="light-gray" type="weak" size="small">Tag_name</app-tag>
        <app-tag status="light-gray" type="solid" size="small">Tag_name</app-tag>

        <app-tag status="white" type="weak" size="default">Tag_name</app-tag>
        <span></span>
        <app-tag status="white" type="weak" size="small">Tag_name</app-tag>
        <span></span>
      </div>
    `),
  }),
};
