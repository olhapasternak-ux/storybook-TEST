import type { Meta, StoryObj } from '@storybook/angular';
import { Chip } from './chip';

/**
 * Chip — mirrors the Figma "Chip" component (node 680:7993).
 * Real states: Default / Hover / Focused / Disabled × size (md/lg/xl) ×
 * type (Outline/Filed — spelled "filled" here) × variants (Default/
 * Dismissable). Hover/Focused are CSS/native interaction states shown via
 * the pseudo-states addon. Disabled disables both the body and close
 * buttons.
 */
const meta: Meta<Chip> = {
  title: 'Atoms/Chip',
  component: Chip,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=680-7993',
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg', 'xl'], description: 'Figma "size"' },
    type: {
      control: 'inline-radio',
      options: ['outline', 'filled'],
      description: 'Outline (bordered, white) or Filled (grey, Figma "Filed")',
    },
    dismissible: {
      control: 'boolean',
      description: 'Shows the trailing remove (×) button (Figma "variants=Dismissable")',
    },
    disabled: { control: 'boolean', description: 'Disables the body and close buttons' },
    icon: {
      control: 'boolean',
      description: 'Show the leading decorative placeholder square (Figma "chip input + label")',
    },
  },
  render: (args) => ({
    props: args,
    template: `<app-chip [size]="size" [type]="type" [dismissible]="dismissible" [disabled]="disabled" [icon]="icon">Label</app-chip>`,
  }),
};
export default meta;
type Story = StoryObj<Chip>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {
  args: { size: 'md', type: 'outline', dismissible: false, disabled: false, icon: false },
};

// ─── VARIANTS ──────────────────────────────────────────────────────────
export const Filled: Story = { args: { ...Default.args, type: 'filled' } };
export const Dismissible: Story = { args: { ...Default.args, dismissible: true } };
export const FilledDismissible: Story = {
  args: { ...Default.args, type: 'filled', dismissible: true },
};
export const WithIcon: Story = { args: { ...Default.args, icon: true } };

// ─── SIZES ─────────────────────────────────────────────────────────────
export const Large: Story = { args: { ...Default.args, size: 'lg' } };
export const ExtraLarge: Story = { args: { ...Default.args, size: 'xl' } };

// ─── HOVER / FOCUS (Outline and Filled, both react differently — see chip.css) ─
const pairTemplate = (dismissible: boolean) => `
  <div style="display:flex; gap:16px; align-items:center;">
    <app-chip type="outline" [dismissible]="${dismissible}">Label</app-chip>
    <app-chip type="filled" [dismissible]="${dismissible}">Label</app-chip>
  </div>
`;

export const Hover: Story = {
  parameters: { pseudo: { hover: ['.chip-body'] } },
  render: () => ({ template: pairTemplate(false) }),
};
export const Focused: Story = {
  args: {
    size: 'xl',
  },

  parameters: { pseudo: { focusVisible: ['.chip-body'] } },
  render: () => ({ template: pairTemplate(false) }),
};
export const CloseButtonHover: Story = {
  parameters: { pseudo: { hover: ['.chip-close'] } },
  render: () => ({ template: pairTemplate(true) }),
};
export const CloseButtonFocused: Story = {
  parameters: { pseudo: { focusVisible: ['.chip-close'] } },
  render: () => ({ template: pairTemplate(true) }),
};

// ─── DISABLED ──────────────────────────────────────────────────────────
export const Disabled: Story = { args: { ...Default.args, disabled: true } };
export const DisabledDismissible: Story = {
  args: { ...Default.args, dismissible: true, disabled: true },
};
export const DisabledFilled: Story = { args: { ...Default.args, type: 'filled', disabled: true } };

// ─── EDGE CASES ────────────────────────────────────────────────────────
export const LongLabel: Story = {
  render: () => ({
    template: `<div style="max-width:200px;"><app-chip [dismissible]="true">A very long chip label that could overflow its container</app-chip></div>`,
  }),
};

// ─── INTERACTION (dismiss removes the chip from a list) ────────────────
export const DismissibleList: Story = {
  render: () => ({
    props: {
      items: ['Design', 'Engineering', 'Product', 'Marketing'],
      remove(item: string) {
        this['items'] = this['items'].filter((i: string) => i !== item);
      },
    },
    template: `
      <div style="display:flex; gap:8px; flex-wrap:wrap; min-width:280px;">
        @for (item of items; track item) {
          <app-chip [dismissible]="true" (dismissed)="remove(item)">{{ item }}</app-chip>
        } @empty {
          <span style="color:#9fa2ab; font-size:13px;">No filters selected</span>
        }
      </div>
    `,
  }),
};

// ─── ALL VARIANTS GRID ─────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(4, auto); gap:16px 24px; align-items:center;">
        <app-chip size="md" type="outline">Label</app-chip>
        <app-chip size="md" type="outline" [dismissible]="true">Label</app-chip>
        <app-chip size="md" type="filled">Label</app-chip>
        <app-chip size="md" type="filled" [dismissible]="true">Label</app-chip>

        <app-chip size="lg" type="outline">Label</app-chip>
        <app-chip size="lg" type="outline" [dismissible]="true">Label</app-chip>
        <app-chip size="lg" type="filled">Label</app-chip>
        <app-chip size="lg" type="filled" [dismissible]="true">Label</app-chip>

        <app-chip size="xl" type="outline">Label</app-chip>
        <app-chip size="xl" type="outline" [dismissible]="true">Label</app-chip>
        <app-chip size="xl" type="filled">Label</app-chip>
        <app-chip size="xl" type="filled" [dismissible]="true">Label</app-chip>

        <app-chip size="md" type="outline" [disabled]="true">Label</app-chip>
        <app-chip size="md" type="outline" [dismissible]="true" [disabled]="true">Label</app-chip>
        <app-chip size="md" type="filled" [disabled]="true">Label</app-chip>
        <app-chip size="md" type="filled" [dismissible]="true" [disabled]="true">Label</app-chip>
      </div>
    `,
  }),
};
