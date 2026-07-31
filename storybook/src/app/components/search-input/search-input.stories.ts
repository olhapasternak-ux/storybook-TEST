import type { Meta, StoryObj } from '@storybook/angular';
import { SearchInput } from './search-input';

/** White surround so the field reads against the Figma-style white artboard. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block; width:212px;">${inner}</div>`;

/**
 * SearchInput — mirrors the Figma "Search" component (node 7644:19330):
 * a text field with a fixed leading search icon and a clear button once
 * there's a value (Figma's own "State4"). Container tokens match
 * Control's `medium` size exactly; the search icon is fixed at
 * `--color-text-disabled` in every state (confirmed from Figma, not
 * `currentColor`-following like most icons here).
 */
const meta: Meta<SearchInput> = {
  title: 'Atoms/SearchInput',
  component: SearchInput,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=7644-19330',
    },
  },
  argTypes: {
    value: { control: 'text', description: 'Field value (two-way bindable)' },
    placeholder: { control: 'text', description: 'Placeholder text' },
    disabled: { control: 'boolean', description: 'Disables the field' },
    clearable: { control: 'boolean', description: 'Show a clear button once there\'s a value (Figma "State4")' },
  },
  args: { value: '', placeholder: 'Search', disabled: false, clearable: true },
  // `value` uses model(); sync args back via (valueChange) so typing/
  // clearing isn't stomped by Storybook's re-render. `updateArgs` is only
  // supplied by the standalone story canvas, not the Docs-page canvas —
  // guard with `?.` (see TokenInput's story for why).
  render: (args, { updateArgs }) => ({
    props: { ...args, onValueChange: (value: string) => updateArgs?.({ value }) },
    template: white(`<app-search-input [placeholder]="placeholder" [disabled]="disabled" [clearable]="clearable" [value]="value" (valueChange)="onValueChange($event)"></app-search-input>`),
  }),
};
export default meta;
type Story = StoryObj<SearchInput>;

// ─── DEFAULT (interactive — type to reveal the clear button) ──────────
export const Default: Story = {};

// ─── STATES ────────────────────────────────────────────────────────────
export const Hover: Story = { parameters: { pseudo: { hover: ['.search-input'] } } };
export const Focus: Story = { parameters: { pseudo: { focusWithin: ['.search-input'] } } };
export const Filled: Story = { args: { value: 'Input' } };
export const Disabled: Story = { args: { disabled: true, value: 'Input' } };

// ─── SLOTS ─────────────────────────────────────────────────────────────
export const NotClearable: Story = { args: { clearable: false, value: 'Input' } };

// ─── ALL STATES GRID ───────────────────────────────────────────────────
export const AllStates: Story = {
  render: () => ({
    template: white(`
      <div style="display:flex; flex-direction:column; gap:12px;">
        <app-search-input></app-search-input>
        <app-search-input value="Input"></app-search-input>
        <app-search-input [disabled]="true" value="Input"></app-search-input>
      </div>
    `),
  }),
};
