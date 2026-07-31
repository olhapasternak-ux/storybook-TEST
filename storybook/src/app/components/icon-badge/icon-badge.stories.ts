import type { Meta, StoryObj } from '@storybook/angular';
import { IconBadge } from './icon-badge';

/** White surround so badges read against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block">${inner}</div>`;

/**
 * IconBadge — mirrors the Figma "icon / badge" component (node 198:256).
 * Real variants: type (primary/secondary/tertiary/error solid/error soft) ×
 * size (content/dot) — all 10 combinations exist in Figma. Static indicator,
 * no interactive states.
 */
const meta: Meta<IconBadge> = {
  title: 'Atoms/IconBadge',
  component: IconBadge,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=198-256',
    },
  },
  argTypes: {
    type: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'error-solid', 'error-soft'], description: 'Visual style (Figma "type")' },
    size: { control: 'inline-radio', options: ['content', 'dot'], description: 'content = label pill, dot = plain indicator (Figma "size")' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-icon-badge [type]="type" [size]="size">1</app-icon-badge>`),
  }),
};
export default meta;
type Story = StoryObj<IconBadge>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = { args: { type: 'primary', size: 'content' } };

// ─── TYPES (content) ───────────────────────────────────────────────────
export const Primary: Story = { args: { ...Default.args, type: 'primary' } };
export const Secondary: Story = { args: { ...Default.args, type: 'secondary' } };
export const Tertiary: Story = { args: { ...Default.args, type: 'tertiary' } };
export const ErrorSolid: Story = { args: { ...Default.args, type: 'error-solid' } };
export const ErrorSoft: Story = { args: { ...Default.args, type: 'error-soft' } };

// ─── DOT ────────────────────────────────────────────────────────────────
export const Dot: Story = { args: { ...Default.args, size: 'dot' } };

// ─── ALL VARIANTS GRID (mirrors the Figma frame: type × size) ─────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:grid; grid-template-columns:repeat(2, auto); gap:16px 32px; align-items:center;">
        <app-icon-badge type="primary" size="content">1</app-icon-badge>
        <app-icon-badge type="primary" size="dot"></app-icon-badge>
        <app-icon-badge type="secondary" size="content">1</app-icon-badge>
        <app-icon-badge type="secondary" size="dot"></app-icon-badge>
        <app-icon-badge type="error-solid" size="content">1</app-icon-badge>
        <app-icon-badge type="error-solid" size="dot"></app-icon-badge>
        <app-icon-badge type="error-soft" size="content">1</app-icon-badge>
        <app-icon-badge type="error-soft" size="dot"></app-icon-badge>
        <app-icon-badge type="tertiary" size="content">1</app-icon-badge>
        <app-icon-badge type="tertiary" size="dot"></app-icon-badge>
      </div>
    `),
  }),
};
