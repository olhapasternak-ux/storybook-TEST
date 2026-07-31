import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta = {
  title: 'Foundations/Shadows',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

/** All 7 effect styles from the Figma library, applied as --shadow-* tokens. */
export const Elevation: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6 bg-surface-level-1 p-8 text-text">
        <h2 class="text-h3 text-text-secondary">Shadows — effect styles</h2>
        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div class="flex flex-col items-center gap-3">
            <div class="h-20 w-full rounded-xl bg-surface shadow-elevation-1"></div>
            <span class="text-caption text-text-secondary">shadow-elevation-1</span>
          </div>
          <div class="flex flex-col items-center gap-3">
            <div class="h-20 w-full rounded-xl bg-surface shadow-elevation-2"></div>
            <span class="text-caption text-text-secondary">shadow-elevation-2</span>
          </div>
          <div class="flex flex-col items-center gap-3">
            <div class="h-20 w-full rounded-xl bg-surface shadow-elevation-3"></div>
            <span class="text-caption text-text-secondary">shadow-elevation-3</span>
          </div>
          <div class="flex flex-col items-center gap-3">
            <div class="h-20 w-full rounded-xl bg-surface shadow-button"></div>
            <span class="text-caption text-text-secondary">shadow-button</span>
          </div>
          <div class="flex flex-col items-center gap-3">
            <div class="h-20 w-full rounded-xl bg-action-primary shadow-focus"></div>
            <span class="text-caption text-text-secondary">shadow-focus</span>
          </div>
          <div class="flex flex-col items-center gap-3">
            <div class="h-20 w-full rounded-xl bg-surface-level-2 shadow-scroll-top"></div>
            <span class="text-caption text-text-secondary">shadow-scroll-top (inset)</span>
          </div>
          <div class="flex flex-col items-center gap-3">
            <div class="h-20 w-full rounded-xl bg-surface-level-2 shadow-scroll-bottom"></div>
            <span class="text-caption text-text-secondary">shadow-scroll-bottom (inset)</span>
          </div>
        </div>
      </div>
    `,
  }),
};
