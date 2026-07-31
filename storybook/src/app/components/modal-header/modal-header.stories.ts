import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { ModalHeader } from './modal-header';
import { Stepper } from '../stepper/stepper';

/**
 * ModalHeader — the top section of a modal (optional leading icon, title,
 * close ×). Mirrors the Figma "modal-section / title" component (node
 * 355:807). `showIcon` is Figma's hidden boolean "Show icon" (default off).
 */
const meta: Meta<ModalHeader> = {
  title: 'Molecules/ModalHeader',
  component: ModalHeader,
  parameters: {
    layout: 'padded',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=355-807',
    },
  },
  argTypes: {
    title: { control: 'text', description: 'Title text (Figma nested "modal-title")' },
    showIcon: { control: 'boolean', description: 'Show the leading icon (Figma hidden boolean "Show icon")' },
    closed: { action: 'closed', description: 'Emitted when the close (×) button is clicked' },
  },
  args: {
    title: 'Title',
    showIcon: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width:600px; max-width:100%;">
        <app-modal-header [title]="title" [showIcon]="showIcon" (closed)="closed()" />
      </div>`,
  }),
};
export default meta;
type Story = StoryObj<ModalHeader>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── VARIANTS ──────────────────────────────────────────────────────────
export const WithIcon: Story = { args: { showIcon: true } };

// ─── STATES ──────────────────────────────────────────────────────────────
export const CloseHover: Story = {
  parameters: { pseudo: { hover: true } },
};

// ─── EDGE CASE (long title) ──────────────────────────────────────────────
export const LongTitle: Story = {
  args: { title: 'Import the selected pages into your current workspace' },
};

// ─── STEPPER TYPE (projected center content) ─────────────────────────────
// Mirrors the Figma "modal-section > title" that embeds a Stepper instead of
// the title. Any center content can be projected; here it's <app-stepper>.
export const WithStepper: Story = {
  decorators: [moduleMetadata({ imports: [Stepper] })],
  render: () => ({
    props: {
      steps: [
        { label: 'Add client details' },
        { label: 'Select form' },
        { label: 'Result' },
      ],
    },
    template: `
      <div style="width:640px; max-width:100%;">
        <app-modal-header>
          <app-stepper [steps]="steps" [activeIndex]="0" />
        </app-modal-header>
      </div>`,
  }),
};
