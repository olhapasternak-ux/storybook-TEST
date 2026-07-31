import type { Meta, StoryObj } from '@storybook/angular';
import { Logo } from './logo';

/** White surround so texture/dark variants read against a neutral background. */
const white = (inner: string) => `<div style="background:#ffffff; padding:24px; border-radius:8px; display:inline-block;">${inner}</div>`;

/** A lilac swatch strip, matching the Figma "Logos" artboard background, for the light/white variants that disappear on plain white. */
const lilac = (inner: string) => `<div style="background:#c9c3e0; padding:24px; border-radius:8px; display:inline-block;">${inner}</div>`;

const row = (cells: string) => `<div style="display:flex; align-items:center; gap:24px;">${cells}</div>`;
const grid = (rows: string) => `<div style="display:flex; flex-direction:column; gap:16px;">${rows}</div>`;

/**
 * Logo — mirrors the Figma "Logos" section (node 3736:1771): three product
 * brand marks (xilo, qms, ai), each in a color × type grid. Rendered from
 * static per-variant exports (`public/logos/<brand>/...png`) rather than
 * hand-built markup — see the component's own doc comment for why
 * (the `texture` color is a procedural gradient mesh, not a flat vector).
 */
const meta: Meta<Logo> = {
  title: 'Atoms/Logo',
  component: Logo,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=3736-1771',
    },
  },
  argTypes: {
    brand: { control: 'inline-radio', options: ['xilo', 'qms', 'ai'], description: 'Product brand' },
    type: { control: 'inline-radio', options: ['horizontal', 'vertical', 'badge'], description: 'Layout — "vertical" only exists for xilo' },
    color: {
      control: 'select',
      options: ['texture', 'white', 'black', 'purple', 'light-purple'],
      description: 'Fill color/treatment — "light-purple" only exists for qms/ai badges',
    },
    size: { control: 'inline-radio', options: ['s', 'xs'], description: 'Only meaningful for brand="ai"' },
  },
  args: {
    brand: 'xilo', type: 'badge', color: 'black', size: 's',
  },
  render: (args) => ({
    props: args,
    template: white(`<app-logo [brand]="brand" [type]="type" [color]="color" [size]="size"></app-logo>`),
  }),
};
export default meta;
type Story = StoryObj<Logo>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {};

// ─── XILO — color × type grid (node 364:1854) ──────────────────────────
export const XiloAllVariants: Story = {
  render: () => ({
    template: lilac(grid(`
      ${row(`
        <app-logo brand="xilo" color="black" type="badge"></app-logo>
        <app-logo brand="xilo" color="black" type="horizontal"></app-logo>
        <app-logo brand="xilo" color="black" type="vertical"></app-logo>
      `)}
      ${row(`
        <app-logo brand="xilo" color="purple" type="badge"></app-logo>
        <app-logo brand="xilo" color="purple" type="horizontal"></app-logo>
        <app-logo brand="xilo" color="purple" type="vertical"></app-logo>
      `)}
      ${row(`
        <app-logo brand="xilo" color="white" type="badge"></app-logo>
        <app-logo brand="xilo" color="white" type="horizontal"></app-logo>
        <app-logo brand="xilo" color="white" type="vertical"></app-logo>
      `)}
      ${row(`
        <app-logo brand="xilo" color="texture" type="badge"></app-logo>
        <app-logo brand="xilo" color="texture" type="horizontal"></app-logo>
        <app-logo brand="xilo" color="texture" type="vertical"></app-logo>
      `)}
    `)),
  }),
};

// ─── QMS — color × type grid (node 3736:806, no "vertical") ────────────
export const QmsAllVariants: Story = {
  render: () => ({
    template: lilac(grid(`
      ${row(`
        <app-logo brand="qms" color="black" type="badge"></app-logo>
        <app-logo brand="qms" color="black" type="horizontal"></app-logo>
      `)}
      ${row(`
        <app-logo brand="qms" color="purple" type="badge"></app-logo>
        <app-logo brand="qms" color="purple" type="horizontal"></app-logo>
      `)}
      ${row(`
        <app-logo brand="qms" color="white" type="badge"></app-logo>
        <app-logo brand="qms" color="white" type="horizontal"></app-logo>
      `)}
      ${row(`
        <app-logo brand="qms" color="texture" type="badge"></app-logo>
        <app-logo brand="qms" color="texture" type="horizontal"></app-logo>
      `)}
      ${row(`<app-logo brand="qms" color="light-purple" type="badge"></app-logo>`)}
    `)),
  }),
};

// ─── AI — size × color × type grid (node 2028:12958) ───────────────────
export const AiAllVariants: Story = {
  render: () => ({
    template: lilac(grid(`
      ${row(`
        <app-logo brand="ai" size="s" color="black" type="badge"></app-logo>
        <app-logo brand="ai" size="xs" color="black" type="badge"></app-logo>
        <app-logo brand="ai" size="s" color="black" type="horizontal"></app-logo>
      `)}
      ${row(`
        <app-logo brand="ai" size="s" color="purple" type="badge"></app-logo>
        <app-logo brand="ai" size="xs" color="purple" type="badge"></app-logo>
        <app-logo brand="ai" size="s" color="purple" type="horizontal"></app-logo>
      `)}
      ${row(`
        <app-logo brand="ai" size="s" color="white" type="badge"></app-logo>
        <app-logo brand="ai" size="xs" color="white" type="badge"></app-logo>
        <app-logo brand="ai" size="s" color="white" type="horizontal"></app-logo>
      `)}
      ${row(`
        <app-logo brand="ai" size="s" color="texture" type="badge"></app-logo>
        <app-logo brand="ai" size="xs" color="texture" type="badge"></app-logo>
        <app-logo brand="ai" size="s" color="texture" type="horizontal"></app-logo>
      `)}
      ${row(`
        <app-logo brand="ai" size="s" color="light-purple" type="badge"></app-logo>
        <app-logo brand="ai" size="xs" color="light-purple" type="badge"></app-logo>
      `)}
    `)),
  }),
};
