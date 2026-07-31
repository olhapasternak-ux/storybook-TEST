import type { Meta, StoryObj } from '@storybook/angular';

/** Primitive color ramps (solid). */
const ramps = [
  { name: 'accent', steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: 'brand', steps: [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: 'gray', steps: [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 950] },
  { name: 'green', steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: 'orange', steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: 'red', steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
];

/** Alpha ramps (suffix = opacity %). */
const alphaSteps = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

/** Semantic tokens grouped by role. Each item is the part after `--color-`. */
const semanticGroups = [
  {
    title: 'Action',
    items: [
      'action-primary', 'action-primary-hover', 'action-primary-press', 'action-primary-disabled',
      'action-secondary', 'action-secondary-hover', 'action-secondary-disabled',
      'action-accent', 'action-accent-hover', 'action-accent-disabled',
      'action-success', 'action-success-hover', 'action-success-disabled',
      'action-warning', 'action-warning-hover', 'action-warning-disabled',
      'action-error', 'action-error-hover', 'action-error-disabled',
      'action-outline', 'action-outline-hover', 'action-outline-disabled',
      'action-transparent', 'action-transparent-hover', 'action-transparent-disabled',
    ],
  },
  {
    title: 'Surface',
    items: [
      'surface', 'surface-level-05', 'surface-level-1', 'surface-level-2', 'surface-level-3',
      'surface-primary', 'surface-primary-level-1', 'surface-primary-level-2',
      'surface-accent', 'surface-accent-level-1',
      'surface-success', 'surface-success-level-1',
      'surface-warning', 'surface-warning-level-1',
      'surface-error', 'surface-error-level-1',
    ],
  },
  {
    title: 'Text',
    items: [
      'text', 'text-secondary', 'text-disabled', 'text-white', 'text-white-secondary',
      'text-accent', 'text-accent-hover', 'text-accent-disabled',
      'text-link', 'text-link-hover', 'text-link-disabled',
      'text-success', 'text-success-hover', 'text-success-disabled',
      'text-warning', 'text-warning-hover', 'text-warning-disabled',
      'text-error', 'text-error-hover', 'text-error-disabled',
    ],
  },
  {
    title: 'Border',
    items: [
      'border', 'border-level-1', 'border-primary', 'border-primary-level-1',
      'border-transparent', 'border-transparent-level-1', 'border-transparent-level-2', 'border-strong',
    ],
  },
];

const cssVar = (token: string) => `var(--color-${token})`;

const meta: Meta = {
  title: 'Foundations/Colors',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

/** Every color token from the Figma "XILO 2.0 / Design System" library. */
export const Palette: Story = {
  render: () => ({
    props: { ramps, alphaSteps, semanticGroups, cssVar },
    template: `
      <div class="flex flex-col gap-10 bg-surface-level-1 p-8 text-text">

        <section class="flex flex-col gap-6">
          <h2 class="text-h3 text-text-secondary">Primitives — ramps</h2>
          @for (ramp of ramps; track ramp.name) {
            <div class="flex flex-col gap-2">
              <span class="text-body-sm-medium capitalize">{{ ramp.name }}</span>
              <div class="flex flex-wrap gap-2">
                @for (step of ramp.steps; track step) {
                  <div class="flex flex-col items-center gap-1">
                    <div class="h-12 w-12 rounded-lg border border-border-level-1"
                         [style.backgroundColor]="cssVar(ramp.name + '-' + step)"></div>
                    <span class="text-caption text-text-secondary">{{ step }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </section>

        <section class="flex flex-col gap-6">
          <h2 class="text-h3 text-text-secondary">Primitives — alpha</h2>
          <div class="flex flex-col gap-2">
            <span class="text-body-sm-medium">black (% opacity)</span>
            <div class="flex flex-wrap gap-2 rounded-lg p-2">
              @for (step of alphaSteps; track step) {
                <div class="flex flex-col items-center gap-1">
                  <div class="h-12 w-12 rounded-lg border border-border-level-1"
                       [style.backgroundColor]="cssVar('black-' + step)"></div>
                  <span class="text-caption text-text-secondary">{{ step }}</span>
                </div>
              }
            </div>
          </div>
          <div class="flex flex-col gap-2">
            <span class="text-body-sm-medium">white (% opacity)</span>
            <div class="flex flex-wrap gap-2 rounded-lg bg-gray-800 p-2">
              @for (step of alphaSteps; track step) {
                <div class="flex flex-col items-center gap-1">
                  <div class="h-12 w-12 rounded-lg border border-border-transparent-level-2"
                       [style.backgroundColor]="cssVar('white-' + step)"></div>
                  <span class="text-caption text-text-white-secondary">{{ step }}</span>
                </div>
              }
            </div>
          </div>
        </section>

        @for (group of semanticGroups; track group.title) {
          <section class="flex flex-col gap-4">
            <h2 class="text-h3 text-text-secondary">Semantic — {{ group.title }}</h2>
            <div class="flex flex-wrap gap-3">
              @for (item of group.items; track item) {
                <div class="flex w-28 flex-col items-center gap-1">
                  <div class="h-12 w-full rounded-lg border border-border-level-1"
                       [style.backgroundColor]="cssVar(item)"></div>
                  <span class="text-caption text-text-secondary text-center break-all">{{ item }}</span>
                </div>
              }
            </div>
          </section>
        }

      </div>
    `,
  }),
};
