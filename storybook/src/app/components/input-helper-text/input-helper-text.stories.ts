import type { Meta, StoryObj } from '@storybook/angular';
import { InputHelperText } from './input-helper-text';

/** White surround so text reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block">${inner}</div>`;

/**
 * InputHelperText — mirrors the Figma "Input/Helper Text" component
 * (node 7628:5140). Real variants: type (Default/Error) × size (S/M),
 * plus an `icon` boolean. Static, no interactive states.
 *
 * Trimmed to Default/Error only — Figma also defines Warning/Success,
 * dropped here per team decision, not implemented.
 */
const meta: Meta<InputHelperText> = {
  title: 'Atoms/InputHelperText',
  component: InputHelperText,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7628-5140',
    },
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['default', 'error'], description: 'Semantic tone (Figma "type")' },
    size: { control: 'inline-radio', options: ['S', 'M'], description: 'Figma "size"' },
    icon: { control: 'boolean', description: 'Show the leading icon (Figma "icon")' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-input-helper-text [type]="type" [size]="size" [icon]="icon">Helper text</app-input-helper-text>`),
  }),
};
export default meta;
type Story = StoryObj<InputHelperText>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = { args: { type: 'default', size: 'S', icon: false } };

// ─── TYPES ─────────────────────────────────────────────────────────────
export const ErrorType: Story = { args: { type: 'error', size: 'S', icon: false }, render: (args) => ({ props: args, template: white(`<app-input-helper-text [type]="type" [size]="size" [icon]="icon">Error text</app-input-helper-text>`) }) };

// ─── SIZES ─────────────────────────────────────────────────────────────
export const SizeS: Story = { args: { ...Default.args, size: 'S' } };
export const SizeM: Story = { args: { ...Default.args, size: 'M' } };

// ─── WITH ICON ─────────────────────────────────────────────────────────
export const WithIcon: Story = { args: { type: 'error', size: 'S', icon: true }, render: (args) => ({ props: args, template: white(`<app-input-helper-text [type]="type" [size]="size" [icon]="icon">Error text</app-input-helper-text>`) }) };

// ─── ALL VARIANTS GRID (mirrors the Figma frame: type × size) ─────────
export const AllVariants: Story = {
  render: () => ({
    template: white(`
      <div style="display:grid; grid-template-columns:repeat(2, auto); gap:8px 32px;">
        <app-input-helper-text type="default" size="S">Helper text</app-input-helper-text>
        <app-input-helper-text type="default" size="M">Helper text</app-input-helper-text>
        <app-input-helper-text type="error" size="S">Error text</app-input-helper-text>
        <app-input-helper-text type="error" size="M">Error text</app-input-helper-text>
      </div>
    `),
  }),
};
