import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta = {
  title: 'Foundations/Typography',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

/** All 13 text styles from the Figma library, rendered at their token values. */
export const Scale: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3 bg-surface-level-1 p-8 text-text">
        <h2 class="text-h3 text-text-secondary mb-2">Typography — 13 styles (Inter)</h2>
        <p class="text-h1">H1 · heading/H1 — 32/40 · 600</p>
        <p class="text-h2">H2 · heading/H2 — 26/32 · 600</p>
        <p class="text-h3">H3 · heading/H3 — 22/27 · 600</p>
        <p class="text-body-lg">Body L regular · body/L/regular — 18/24 · 400</p>
        <p class="text-body-lg-medium">Body L medium · body/L/medium — 18/24 · 500</p>
        <p class="text-body-md">Body M regular · body/M/regular — 15/24 · 400</p>
        <p class="text-body-md-medium">Body M medium · body/M/medium — 15/21 · 500</p>
        <p class="text-body-sm">Body S regular · body/S/regular — 13/20 · 400</p>
        <p class="text-body-sm-medium">Body S medium · body/S/medium — 13/20 · 500</p>
        <p class="text-caption text-text-secondary">Caption regular · caption/regular — 13/20 · 400</p>
        <p class="text-caption-medium text-text-secondary">Caption medium · caption/medium — 13/20 · 500</p>
        <p class="text-button">Button default · button/default — 15/24 · 500</p>
        <p class="text-button-inline">Button inline · button/inline — 13/20 · 500</p>
      </div>
    `,
  }),
};
