import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { Modal } from './modal';
import { ModalHeader } from '../modal-header/modal-header';
import { ModalFooter } from '../modal-footer/modal-footer';
import { FieldInput } from '../field-input/field-input';
import { Stepper } from '../stepper/stepper';

/**
 * Modal — the dialog window shell (organism). Composes ModalHeader + a
 * scrollable body + ModalFooter inside an elevated rounded card. Mirrors the
 * Figma modal frames (e.g. "Add Attachments", node 2734:91950).
 */
const meta: Meta<Modal> = {
  title: 'Organisms/Modal',
  component: Modal,
  decorators: [
    moduleMetadata({ imports: [ModalHeader, ModalFooter, FieldInput, Stepper] }),
  ],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/r6mNwVHveUOOAakh1AhqxK/XILO-2.0-%3E-Settings?node-id=2734-91950',
    },
  },
};
export default meta;
type Story = StoryObj<Modal>;

// ─── EXAMPLE: "New Item" form modal (Figma node 2734:91950) ──────────────
export const NewItem: Story = {
  render: () => ({
    template: `
      <div style="width:540px; max-width:100%;">
        <app-modal>
          <app-modal-header modalHeader title="New Item" />

          <div modalBody class="flex flex-col gap-4 w-full">
            <app-field-input labelText="Name" [required]="true" [showHelperText]="false" placeholder="ex. Item name" />
            <app-field-input labelText="First name" [showHelperText]="false" placeholder="ex. John" />
            <app-field-input labelText="Last name" [showHelperText]="false" placeholder="ex. Doe" />
            <app-field-input labelText="Email" [showHelperText]="false" placeholder="ex. john@example.com" />
            <app-field-input labelText="Phone" [showHelperText]="false" placeholder="(000) 000-0000" />
          </div>

          <app-modal-footer modalFooter secondaryLabel="Cancel" primaryLabel="Create Item" />
        </app-modal>
      </div>`,
  }),
};

// ─── MINIMAL: a short confirmation dialog ────────────────────────────────
export const Minimal: Story = {
  render: () => ({
    template: `
      <div style="width:420px; max-width:100%;">
        <app-modal>
          <app-modal-header modalHeader title="Delete item?" />
          <div modalBody class="flex flex-col gap-2 w-full">
            <p class="text-body-md text-text-secondary">
              This action can't be undone. The item will be permanently removed.
            </p>
          </div>
          <app-modal-footer modalFooter secondaryLabel="Cancel" primaryLabel="Delete" />
        </app-modal>
      </div>`,
  }),
};

// ─── STEPPER HEADER: a wizard-style modal ────────────────────────────────
export const WithStepperHeader: Story = {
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
        <app-modal>
          <app-modal-header modalHeader>
            <app-stepper [steps]="steps" [activeIndex]="0" />
          </app-modal-header>

          <div modalBody class="flex flex-col gap-4 w-full">
            <app-field-input labelText="Client name" [required]="true" [showHelperText]="false" placeholder="ex. Acme Inc." />
            <app-field-input labelText="Contact email" [showHelperText]="false" placeholder="ex. hello@acme.com" />
          </div>

          <app-modal-footer modalFooter [leftAction]="true" leftActionLabel="Back" secondaryLabel="Cancel" primaryLabel="Next" />
        </app-modal>
      </div>`,
  }),
};
