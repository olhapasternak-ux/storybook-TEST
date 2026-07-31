import type { Meta, StoryObj } from '@storybook/angular';
import { InputLabel } from './input-label';

/** White surround so labels read against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block">${inner}</div>`;

/**
 * InputLabel — mirrors the Figma "Input/Label" component (node 7641:4631):
 * label text + required asterisk + "(Optional)" + info tooltip + a
 * trailing Tag. The Tag badge reuses this project's own <app-tag> directly
 * (Figma's own instance is a Tag, status=yellow/weak, icon hidden) — no
 * visual logic is duplicated here. Static, no interactive states.
 */
const meta: Meta<InputLabel> = {
  title: 'Atoms/InputLabel',
  component: InputLabel,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7641-4631',
    },
  },
  argTypes: {
    required: { control: 'boolean', description: 'Show the red required asterisk (Figma "required")' },
    optional: { control: 'boolean', description: 'Show the "(Optional)" hint (Figma "optional")' },
    tooltip: { control: 'boolean', description: 'Show the info tooltip icon (Figma "tooltip")' },
    tag: { control: 'boolean', description: 'Show the trailing Tag badge (Figma "tag")' },
    tagLabel: { control: 'text', description: 'Tag label text' },
    tagStatus: { control: 'select', options: ['blue', 'purple', 'yellow', 'green', 'red', 'gray', 'light-gray', 'white'], description: 'Tag status/color (reuses <app-tag>)' },
  },
  render: (args) => ({
    props: args,
    template: white(`<app-input-label [required]="required" [optional]="optional" [tooltip]="tooltip" [tag]="tag" [tagLabel]="tagLabel" [tagStatus]="tagStatus">Label</app-input-label>`),
  }),
};
export default meta;
type Story = StoryObj<InputLabel>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = { args: { required: false, optional: false, tooltip: false, tag: false, tagLabel: 'Tag_name', tagStatus: 'yellow' } };

// ─── FULL (mirrors the Figma default instance: all parts on) ──────────
export const Full: Story = { args: { ...Default.args, required: true, optional: true, tooltip: true, tag: true } };

// ─── INDIVIDUAL PARTS ──────────────────────────────────────────────────
export const Required: Story = { args: { ...Default.args, required: true } };
export const Optional: Story = { args: { ...Default.args, optional: true } };
export const WithTooltip: Story = { args: { ...Default.args, tooltip: true } };
export const WithTag: Story = { args: { ...Default.args, tag: true } };

// ─── ALL PARTS GRID ────────────────────────────────────────────────────
export const AllParts: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:16px; align-items:flex-start;">
        <app-input-label>Label</app-input-label>
        <app-input-label [required]="true">Label</app-input-label>
        <app-input-label [optional]="true">Label</app-input-label>
        <app-input-label [tooltip]="true">Label</app-input-label>
        <app-input-label [tag]="true">Label</app-input-label>
        <app-input-label [required]="true" [optional]="true" [tooltip]="true" [tag]="true">Label</app-input-label>
      </div>
    `),
  }),
};
