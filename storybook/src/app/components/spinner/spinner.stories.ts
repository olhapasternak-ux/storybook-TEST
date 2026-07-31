import type { Meta, StoryObj } from '@storybook/angular';
import { Spinner } from './spinner';

/** White surround so the spinner reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block;">${inner}</div>`;

/**
 * Spinner — mirrors the Figma "Spinner" component (node 7463:49270): a
 * ring with a conic gradient fading from transparent to solid
 * `action/primary`, plus a small highlight dot at the leading edge,
 * rotating continuously. Figma only defines a 48px instance; `size`
 * (16/20/24/32/40) is AI-defined, keeping the same proportions.
 */
const meta: Meta<Spinner> = {
  title: 'Atoms/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7463-49270',
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: [16, 20, 24, 32, 40], description: 'Diameter in pixels' },
  },
  args: {
    size: 24,
  },
  render: (args) => ({
    props: args,
    template: white(`<app-spinner [size]="size"></app-spinner>`),
  }),
};
export default meta;
type Story = StoryObj<Spinner>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── SIZES ─────────────────────────────────────────────────────────────
export const Size16: Story = { args: { size: 16 } };
export const Size20: Story = { args: { size: 20 } };
export const Size24: Story = { args: { size: 24 } };
export const Size32: Story = { args: { size: 32 } };
export const Size40: Story = { args: { size: 40 } };

// ─── ALL SIZES GRID ────────────────────────────────────────────────────
export const AllSizes: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; align-items:center; gap:24px;">
        <app-spinner [size]="16"></app-spinner>
        <app-spinner [size]="20"></app-spinner>
        <app-spinner [size]="24"></app-spinner>
        <app-spinner [size]="32"></app-spinner>
        <app-spinner [size]="40"></app-spinner>
      </div>
    `),
  }),
};
