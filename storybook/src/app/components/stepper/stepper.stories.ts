import type { Meta, StoryObj } from '@storybook/angular';
import { Stepper } from './stepper';

/**
 * Stepper — a horizontal row of StepHeaders. Mirrors the Figma "Stepper"
 * component (node 2718:91877). Drive it with `steps` + `activeIndex`
 * (derived states) or give a step its own `variant` to override.
 */
const meta: Meta<Stepper> = {
  title: 'Molecules/Stepper',
  component: Stepper,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/r6mNwVHveUOOAakh1AhqxK/XILO-2.0---Settings?node-id=2718-91877',
    },
  },
  argTypes: {
    activeIndex: {
      control: { type: 'number', min: 0 },
      description: 'Zero-based index of the current step (drives derived variants)',
    },
    steps: { control: 'object', description: 'Ordered steps to render' },
  },
  args: {
    activeIndex: 0,
    steps: [{ label: 'Add client details' }, { label: 'Select form' }, { label: 'Result' }],
  },
  render: (args) => ({
    props: args,
    template: `<app-stepper [steps]="steps" [activeIndex]="activeIndex" />`,
  }),
};
export default meta;
type Story = StoryObj<Stepper>;

// ─── DEFAULT (matches the Figma example) ─────────────────────────────────
export const Default: Story = {};

// ─── PROGRESS (activeIndex walks the flow) ───────────────────────────────
export const FirstStep: Story = { args: { activeIndex: 0 } };
export const MiddleStep: Story = { args: { activeIndex: 1 } };
export const LastStep: Story = { args: { activeIndex: 2 } };
export const AllCompleted: Story = { args: { activeIndex: 3 } };

// ─── EXPLICIT VARIANTS (e.g. a loading step) ─────────────────────────────
export const WithLoadingStep: Story = {
  args: {
    activeIndex: 0,
    steps: [
      { label: 'Add client details' },
      { label: 'Select form', variant: 'loading' },
      { label: 'Result' },
    ],
  },
};

// ─── WITH INFO ICON ──────────────────────────────────────────────────────
export const WithInfo: Story = {
  args: {
    activeIndex: 1,
    steps: [
      { label: 'Add client details' },
      { label: 'Select form', info: true },
      { label: 'Result' },
    ],
  },
};

// ─── TWO STEPS (minimum) ─────────────────────────────────────────────────
export const TwoSteps: Story = {
  args: { activeIndex: 0, steps: [{ label: 'Details' }, { label: 'Review' }] },
};

// ─── PROGRESS OVERVIEW (every position stacked) ──────────────────────────
export const ProgressOverview: Story = {
  render: () => ({
    props: {
      steps: [{ label: 'Add client details' }, { label: 'Select form' }, { label: 'Result' }],
    },
    template: `
      <div style="display:flex; flex-direction:column; gap:20px;">
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div style="font:600 12px Inter; color:#040711;">Step 1 active</div>
          <app-stepper [steps]="steps" [activeIndex]="0" />
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div style="font:600 12px Inter; color:#040711;">Step 2 active</div>
          <app-stepper [steps]="steps" [activeIndex]="1" />
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div style="font:600 12px Inter; color:#040711;">All completed</div>
          <app-stepper [steps]="steps" [activeIndex]="3" />
        </div>
      </div>`,
  }),
};
