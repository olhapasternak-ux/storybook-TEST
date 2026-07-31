import type { Meta, StoryObj } from '@storybook/angular';
import { ModalFooter } from './modal-footer';

/**
 * ModalFooter — the bottom action bar of a modal. Mirrors the Figma
 * "modal-section / actions" component (node 355:804). `leftAction` is Figma's
 * hidden boolean "left-action" (default off) that reveals a far-left button.
 */
const meta: Meta<ModalFooter> = {
  title: 'Molecules/ModalFooter',
  component: ModalFooter,
  parameters: {
    layout: 'padded',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=355-804',
    },
  },
  argTypes: {
    leftAction: { control: 'boolean', description: 'Show the far-left button (Figma hidden boolean "left-action")' },
    leftActionLabel: { control: 'text', description: 'Far-left button label' },
    secondaryLabel: { control: 'text', description: 'Secondary (outline) button label' },
    primaryLabel: { control: 'text', description: 'Primary (filled) button label' },
    leftActionClick: { action: 'leftActionClick' },
    secondaryClick: { action: 'secondaryClick' },
    primaryClick: { action: 'primaryClick' },
  },
  args: {
    leftAction: false,
    leftActionLabel: 'Action',
    secondaryLabel: 'Action',
    primaryLabel: 'Action',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width:600px; max-width:100%;">
        <app-modal-footer
          [leftAction]="leftAction"
          [leftActionLabel]="leftActionLabel"
          [secondaryLabel]="secondaryLabel"
          [primaryLabel]="primaryLabel"
          (leftActionClick)="leftActionClick()"
          (secondaryClick)="secondaryClick()"
          (primaryClick)="primaryClick()"
        />
      </div>`,
  }),
};
export default meta;
type Story = StoryObj<ModalFooter>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── VARIANTS ──────────────────────────────────────────────────────────
export const WithLeftAction: Story = { args: { leftAction: true } };

// ─── REALISTIC LABELS ────────────────────────────────────────────────────
export const RealisticLabels: Story = {
  args: { leftAction: true, leftActionLabel: 'Back', secondaryLabel: 'Cancel', primaryLabel: 'Publish' },
};
