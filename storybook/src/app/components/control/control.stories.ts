import type { Meta, StoryObj } from '@storybook/angular';
import { Control } from './control';

/** White surround so controls read against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block; width:280px;">${inner}</div>`;

/**
 * Control — mirrors the Figma "Control" component (node 7628:4731): the
 * text-input box. Real variants: size ([40] default/[32] medium/[24]
 * "inline", renamed `small` here) × state (Default/Hover/Focus/Error/
 * Disabled), plus prefix/image/suffix/remove/spinner slots. Wraps a real
 * native `<input>` — Hover/Focus are real CSS interaction states, not the
 * static caret mockup Figma uses (see the dropped "InputText" atom).
 */
const meta: Meta<Control> = {
  title: 'Atoms/InputControl',
  component: Control,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7628-4731',
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['default', 'medium', 'small'], description: 'Figma "size" ([40]/[32]/[24], Figma calls the last one "inline")' },
    disabled: { control: 'boolean', description: 'Disables the control (Figma "state=Disabled")' },
    error: { control: 'boolean', description: 'Error state (Figma "state=Error")' },
    prefixIcon: { control: 'boolean', description: 'Show the leading icon (Figma "prefix")' },
    image: { control: 'boolean', description: 'Show the leading avatar (Figma "image")' },
    suffixIcon: { control: 'boolean', description: 'Show the trailing icon (Figma "suffix")' },
    clearable: { control: 'boolean', description: 'Show a clear button once there\'s a value (Figma "remove")' },
    loading: { control: 'boolean', description: 'Show the trailing spinner (Figma "spinner")' },
    placeholder: { control: 'text', description: 'Placeholder text' },
    value: { control: 'text', description: 'Field value (two-way bindable)' },
  },
  args: {
    size: 'default', disabled: false, error: false, prefixIcon: false, image: false,
    suffixIcon: false, clearable: false, loading: false, placeholder: 'Input', value: '',
  },
  // `value` uses Angular's model() (a real two-way `[(value)]` in app code).
  // Storybook's Angular renderer re-pushes `args` into the component's
  // inputs on every re-render, which — without this — fights the model's
  // own internal updates: clicking "clear" (or typing) changes the value
  // for a moment, then the next re-render snaps it back to the static
  // `args.value`. Wiring `(valueChange)` back into `updateArgs` keeps args
  // in sync with the component's real state, so nothing stomps it.
  render: (args, { updateArgs }) => ({
    props: { ...args, onValueChange: (value: string) => updateArgs({ value }) },
    template: white(`<app-control [size]="size" [disabled]="disabled" [error]="error" [prefixIcon]="prefixIcon" [image]="image" [suffixIcon]="suffixIcon" [clearable]="clearable" [loading]="loading" [placeholder]="placeholder" [value]="value" (valueChange)="onValueChange($event)"></app-control>`),
  }),
};
export default meta;
type Story = StoryObj<Control>;

// ─── DEFAULT (interactive) ─────────────────────────────────────────────
export const Default: Story = {
  args: { size: 'default', disabled: false, error: false, prefixIcon: false, image: false, suffixIcon: false, clearable: false, loading: false, placeholder: 'Input', value: '' },
};

// ─── SIZES ─────────────────────────────────────────────────────────────
export const Sizes: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:12px;">
        <app-control size="default" placeholder="Input"></app-control>
        <app-control size="medium" placeholder="Input"></app-control>
        <app-control size="small" placeholder="Input"></app-control>
      </div>
    `),
  }),
};

// ─── STATES ────────────────────────────────────────────────────────────
export const Hover: Story = { parameters: { pseudo: { hover: ['.control'] } } };
export const Focus: Story = { parameters: { pseudo: { focusWithin: ['.control'] } } };
export const ErrorState: Story = { args: { ...Default.args, error: true, value: 'Input' } };
export const Disabled: Story = { args: { ...Default.args, disabled: true, value: 'Input' } };

// ─── SLOTS ─────────────────────────────────────────────────────────────
export const WithPrefixIcon: Story = { args: { ...Default.args, prefixIcon: true } };
export const WithImage: Story = { args: { ...Default.args, image: true } };
export const WithSuffixIcon: Story = { args: { ...Default.args, suffixIcon: true } };
export const Clearable: Story = { args: { ...Default.args, clearable: true, value: 'Input' } };
export const Loading: Story = { args: { ...Default.args, loading: true } };

// ─── ALL STATES GRID (mirrors the Figma frame: state × size) ──────────
export const AllStates: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:12px;">
        <app-control size="default" placeholder="Input"></app-control>
        <app-control size="medium" placeholder="Input"></app-control>
        <app-control size="small" placeholder="Input"></app-control>
        <app-control size="default" [error]="true" value="Input"></app-control>
        <app-control size="medium" [error]="true" value="Input"></app-control>
        <app-control size="small" [error]="true" value="Input"></app-control>
        <app-control size="default" [disabled]="true" value="Input"></app-control>
        <app-control size="medium" [disabled]="true" value="Input"></app-control>
        <app-control size="small" [disabled]="true" value="Input"></app-control>
      </div>
    `),
  }),
};

// ─── ALL SLOTS TOGETHER ────────────────────────────────────────────────
export const AllSlots: Story = {
  args: { ...Default.args, prefixIcon: true, suffixIcon: true, clearable: true, value: 'Input' },
};
