import type { Meta, StoryObj } from '@storybook/angular';
import { TextLink } from './text-link';

/** White surround so links read against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block">${inner}</div>`;

/**
 * TextLink — mirrors the Figma "Text Link" component (node 7260:1648).
 * Real variants: Size (Small/Medium) × Color (Primary/Black) × State
 * (Default/Hover/Focused/Active/Disabled) — all 20 combinations exist in
 * Figma. Hover/Focused/Active are CSS interaction states shown via the
 * pseudo-states addon; Size/Color/Disabled/icon slots are props.
 */
const meta: Meta<TextLink> = {
  title: 'Atoms/TextLink',
  component: TextLink,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7260-1648',
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium'], description: 'Size (Figma "Size")' },
    color: { control: 'inline-radio', options: ['primary', 'black'], description: 'Color (Figma "Color")' },
    disabled: { control: 'boolean', description: 'Disables the link' },
    iconStart: { control: 'boolean', description: 'Show leading icon (Figma "iconStart")' },
    iconEnd: { control: 'boolean', description: 'Show trailing icon (Figma "iconEnd")' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-text-link [size]="size" [color]="color" [disabled]="disabled" [iconStart]="iconStart" [iconEnd]="iconEnd">Text link</app-text-link>`),
  }),
};
export default meta;
type Story = StoryObj<TextLink>;

// ─── DEFAULT (interactive) ────────────────────────────────────────────
export const Default: Story = { args: { size: 'small', color: 'primary', disabled: false, iconStart: false, iconEnd: false } };

// ─── WITH ICONS ────────────────────────────────────────────────────────
export const WithIcons: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-text-link [iconStart]="true">Text link</app-text-link>
        <app-text-link [iconEnd]="true">Text link</app-text-link>
        <app-text-link [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
      </div>
    `),
  }),
};

// ─── SIZES ───────────────────────────────────────────────────────────
export const Sizes: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; gap:16px; align-items:center;">
        <app-text-link size="small" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="medium" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
      </div>
    `),
  }),
};

// ─── COLORS ──────────────────────────────────────────────────────────
export const Primary: Story = { args: { ...Default.args, color: 'primary' } };
export const Black: Story = { args: { ...Default.args, color: 'black' } };

// ─── INTERACTION STATES ────────────────────────────────────────────────
export const Hover: Story = { parameters: { pseudo: { hover: ['.text-link'] } } };
export const Active: Story = { parameters: { pseudo: { active: ['.text-link'] } } };
export const Focused: Story = { parameters: { pseudo: { focusVisible: ['.text-link'] } } };
export const Disabled: Story = { args: { ...Default.args, disabled: true } };

// ─── ALL STATES GRID (Size × Color × Disabled; Hover/Active/Focused are
// separate pseudo-states stories above — the addon forces state per-story,
// not per-element, so they can't be mixed into a single static grid) ──
export const AllStates: Story = {
  render: () => ({
    template: white(`
      <div style="display:grid; grid-template-columns:repeat(4, auto); gap:16px 24px; align-items:center;">
        <app-text-link size="small" color="primary" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="small" color="black" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="medium" color="primary" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="medium" color="black" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="small" color="primary" [disabled]="true" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="small" color="black" [disabled]="true" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="medium" color="primary" [disabled]="true" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
        <app-text-link size="medium" color="black" [disabled]="true" [iconStart]="true" [iconEnd]="true">Text link</app-text-link>
      </div>
    `),
  }),
};
