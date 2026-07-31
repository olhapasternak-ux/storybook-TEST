import type { Meta, StoryObj } from '@storybook/angular';
import { SelectListSubtitle } from './select-list-subtitle';

/** White surround so the row reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:8px; border-radius:8px; display:inline-block; width:366px;">${inner}</div>`;

/**
 * SelectListSubtitle — mirrors the Figma "select-actions > subtitle" layer
 * (node 8497:53487, seen inside "select-list / base" node 8497:53426): a
 * small section-label row for grouping rows inside SelectList's main list.
 */
const meta: Meta<SelectListSubtitle> = {
  title: 'Atoms/SelectListSubtitle',
  component: SelectListSubtitle,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=8497-53426',
    },
  },
  render: () => ({
    template: white(`<app-select-list-subtitle>Subtitle</app-select-list-subtitle>`),
  }),
};
export default meta;
type Story = StoryObj<SelectListSubtitle>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── EDGE CASE — long subtitle ─────────────────────────────────────────
export const LongLabel: Story = {
  render: () => ({
    template: white(`<app-select-list-subtitle>A surprisingly long section label</app-select-list-subtitle>`),
  }),
};
