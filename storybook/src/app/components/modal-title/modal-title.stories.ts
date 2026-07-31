import type { Meta, StoryObj } from '@storybook/angular';
import { ModalTitle } from './modal-title';

/**
 * ModalTitle — the title text block of a modal header. Mirrors the Figma
 * "modal-title" component set (node 1086:12879). Figma's "Property 1" variant
 * (Default / with secondary text) is exposed here as a boolean `secondaryText`.
 */
const meta: Meta<ModalTitle> = {
  title: 'Atoms/ModalTitle',
  component: ModalTitle,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=1086-12879',
    },
  },
  argTypes: {
    title: { control: 'text', description: 'Primary title text (Figma "Title")' },
    secondary: { control: 'text', description: 'Secondary line text (Figma "Secondary")' },
    secondaryText: { control: 'boolean', description: 'Show the secondary line (Figma variant "with secondary text")' },
  },
  args: {
    title: 'Title',
    secondary: 'Title',
    secondaryText: false,
  },
  render: (args) => ({
    props: args,
    template: `<app-modal-title [title]="title" [secondary]="secondary" [secondaryText]="secondaryText" />`,
  }),
};
export default meta;
type Story = StoryObj<ModalTitle>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── VARIANTS ──────────────────────────────────────────────────────────
export const TitleOnly: Story = { args: { secondaryText: false } };
export const WithSecondaryText: Story = { args: { secondaryText: true } };

// ─── EDGE CASE (long text) ───────────────────────────────────────────────
export const LongText: Story = {
  args: {
    secondaryText: true,
    title: 'Import pages into the workspace',
    secondary: 'Choose which pages should be copied over before publishing',
  },
  render: (args) => ({
    props: args,
    template: `<div style="width:320px;"><app-modal-title [title]="title" [secondary]="secondary" [secondaryText]="secondaryText" /></div>`,
  }),
};

// ─── BOTH STATES ─────────────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:24px;">
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div style="font:600 12px Inter; color:#656975;">Default</div>
          <app-modal-title title="Title" />
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div style="font:600 12px Inter; color:#656975;">With secondary text</div>
          <app-modal-title title="Title" secondary="Title" [secondaryText]="true" />
        </div>
      </div>`,
  }),
};
