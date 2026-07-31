import type { Meta, StoryObj } from '@storybook/angular';
import { StepHeader } from './step-header';

/**
 * StepHeader — a single step in a stepper. Mirrors the Figma "step-header"
 * component set (node 724:2562): variant = not started / Loading / current /
 * Completed, with Hover only on the interactive (current/completed) variants.
 */
const meta: Meta<StepHeader> = {
  title: 'Atoms/StepHeader',
  component: StepHeader,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=724-2562',
    },
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['not-started', 'loading', 'current', 'completed'],
      description: 'Step state (Figma "variant")',
    },
    label: { control: 'text', description: 'Label text (Figma "text")' },
    stepNumber: { control: 'text', description: 'Number in the circle (ignored when completed)' },
    info: { control: 'boolean', description: 'Show the trailing info icon (Figma "info")' },
    connector: { control: 'boolean', description: 'Draw the trailing connector line (Figma "stepDivider")' },
  },
  args: {
    variant: 'not-started',
    label: 'Select pages',
    stepNumber: 1,
    info: false,
    connector: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <app-step-header
        [variant]="variant" [label]="label" [stepNumber]="stepNumber"
        [info]="info" [connector]="connector"
      />`,
  }),
};
export default meta;
type Story = StoryObj<StepHeader>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── VARIANTS ──────────────────────────────────────────────────────────
export const NotStarted: Story = { args: { variant: 'not-started' } };
export const Loading: Story = { args: { variant: 'loading' } };
export const Current: Story = { args: { variant: 'current' } };
export const Completed: Story = { args: { variant: 'completed' } };

// ─── STATES (hover — interactive variants only) ──────────────────────────
export const CurrentHover: Story = {
  args: { variant: 'current' },
  parameters: { pseudo: { hover: true } },
};
export const CompletedHover: Story = {
  args: { variant: 'completed' },
  parameters: { pseudo: { hover: true } },
};

// ─── SLOTS ─────────────────────────────────────────────────────────────
export const WithInfo: Story = { args: { variant: 'current', info: true } };
export const NoConnector: Story = { args: { variant: 'completed', connector: false } };

// ─── EDGE CASE (long label) ──────────────────────────────────────────────
export const LongLabel: Story = {
  args: { variant: 'current', label: 'Select the pages you want to import into the workspace' },
};

// ─── FULL STEPPER (composed row) ─────────────────────────────────────────
export const FullStepper: Story = {
  render: () => ({
    template: `
      <div style="display:inline-flex; align-items:center; gap:8px;">
        <app-step-header variant="completed" label="Select pages" [stepNumber]="1" />
        <app-step-header variant="current" label="Configure" [stepNumber]="2" />
        <app-step-header variant="loading" label="Review" [stepNumber]="3" />
        <app-step-header variant="not-started" label="Publish" [stepNumber]="4" [connector]="false" />
      </div>`,
  }),
};

// ─── ALL VARIANTS GRID (mirrors the Figma variant set) ───────────────────
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:24px;">
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="font:600 12px Inter; color:#040711;">Variants</div>
          <div style="display:flex; gap:40px; align-items:center;">
            <app-step-header variant="not-started" />
            <app-step-header variant="loading" />
            <app-step-header variant="current" />
            <app-step-header variant="completed" [connector]="false" />
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="font:600 12px Inter; color:#040711;">With info icon</div>
          <div style="display:flex; gap:40px; align-items:center;">
            <app-step-header variant="current" [info]="true" />
            <app-step-header variant="completed" [info]="true" [connector]="false" />
          </div>
        </div>
      </div>`,
  }),
};
