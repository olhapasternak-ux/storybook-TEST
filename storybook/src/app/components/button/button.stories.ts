import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';

/** White surround so outline buttons read against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block">${inner}</div>`;

/**
 * Button (filled) — mirrors the Figma "button / filled" component (node 6:636).
 * Real states: default / hover / pressed / focus / disabled × sizes
 * default(40) / medium(32) / small(24) × destructive. Hover/pressed/focus are CSS
 * interaction states shown via the pseudo-states addon. Figma has no Focus variant
 * for destructive — the DS-wide focus ring is applied there for accessibility.
 *
 * `size="small"` is Figma's own "inline" (24px) — renamed here for consistency
 * with every other sized component in this system (see button.ts doc).
 */
const meta: Meta<Button> = {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=6-636',
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['filled', 'outline', 'transparent'], description: 'Filled, outline, or transparent' },
    size: { control: 'inline-radio', options: ['default', 'medium', 'small'], description: 'Size (40 / 32 / 24)' },
    destructive: { control: 'boolean', description: 'Destructive (error) styling' },
    disabled: { control: 'boolean', description: 'Disables the button' },
    leftIcon: { control: 'boolean', description: 'Show leading icon (Figma leftIcon)' },
    rightIcon: { control: 'boolean', description: 'Show trailing icon (Figma rightIcon)' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-button [variant]="variant" [size]="size" [destructive]="destructive" [disabled]="disabled" [leftIcon]="leftIcon" [rightIcon]="rightIcon">Button</app-button>`),
  }),
};
export default meta;
type Story = StoryObj<Button>;

// ─── DEFAULT (interactive) ───────────────────────────────────────────
export const Default: Story = { args: { variant: 'filled', size: 'default', destructive: false, disabled: false, leftIcon: false, rightIcon: false } };

// ─── WITH ICONS (leftIcon / rightIcon) ───────────────────────────────
export const WithIcons: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-button [leftIcon]="true">Button</app-button>
        <app-button [rightIcon]="true">Button</app-button>
        <app-button [leftIcon]="true" [rightIcon]="true">Button</app-button>
        <app-button variant="outline" [leftIcon]="true">Button</app-button>
        <app-button variant="transparent" [leftIcon]="true">Button</app-button>
      </div>
    `),
  }),
};

// ─── VARIANTS ────────────────────────────────────────────────────────
export const Filled: Story = { args: { ...Default.args, variant: 'filled' } };
export const Outline: Story = { args: { ...Default.args, variant: 'outline' } };
export const Transparent: Story = { args: { ...Default.args, variant: 'transparent' } };

// ─── SIZES ───────────────────────────────────────────────────────────
export const Sizes: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-button size="default">Button</app-button>
        <app-button size="medium">Button</app-button>
        <app-button size="small">Button</app-button>
      </div>
    `),
  }),
};

// ─── DESTRUCTIVE ─────────────────────────────────────────────────────
export const Destructive: Story = { args: { ...Default.args, destructive: true } };

// ─── INTERACTION STATES (primary) ────────────────────────────────────
export const Hover: Story = { parameters: { pseudo: { hover: ['.btn'] } } };
export const Pressed: Story = { parameters: { pseudo: { active: ['.btn'] } } };
export const Focused: Story = { parameters: { pseudo: { focusVisible: ['.btn'] } } };
export const Disabled: Story = { args: { ...Default.args, disabled: true } };

// ─── ALL STATES GRID (filled + outline + transparent × primary + destructive) ──
export const AllStates: Story = {
  render: () => ({
    template: white(`
      <div style="display:grid; grid-template-columns:repeat(6, auto); gap:16px 24px; align-items:center;">
        <app-button variant="filled">Filled</app-button>
        <app-button variant="filled" [destructive]="true">Filled</app-button>
        <app-button variant="outline">Outline</app-button>
        <app-button variant="outline" [destructive]="true">Outline</app-button>
        <app-button variant="transparent">Transparent</app-button>
        <app-button variant="transparent" [destructive]="true">Transparent</app-button>
        <app-button variant="filled" [disabled]="true">Disabled</app-button>
        <app-button variant="filled" [destructive]="true" [disabled]="true">Disabled</app-button>
        <app-button variant="outline" [disabled]="true">Disabled</app-button>
        <app-button variant="outline" [destructive]="true" [disabled]="true">Disabled</app-button>
        <app-button variant="transparent" [disabled]="true">Disabled</app-button>
        <app-button variant="transparent" [destructive]="true" [disabled]="true">Disabled</app-button>
      </div>
    `),
  }),
};

// ─── TRANSPARENT STATES (hover/pressed/focus need a tinted bg to show) ─
export const TransparentHover: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-button variant="transparent" class="pseudo-hover-target">Button</app-button>
        <app-button variant="transparent" [destructive]="true" class="pseudo-hover-target">Button</app-button>
      </div>
    `),
  }),
  parameters: { pseudo: { hover: ['.pseudo-hover-target'] } },
};
export const TransparentFocused: Story = {
  render: () => ({
    template: white(`<app-button variant="transparent">Button</app-button>`),
  }),
  parameters: { pseudo: { focusVisible: ['.btn'] } },
};
