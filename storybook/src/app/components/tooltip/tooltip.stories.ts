import type { Meta, StoryObj } from '@storybook/angular';
import { Tooltip } from './tooltip';

/**
 * Tooltip — mirrors the Figma "Tooltip" component set, variant "Arrow=None"
 * (node 661:6548). A short dark hint anchored to a trigger element. This
 * design system uses the arrow-less variant only (no pointer/caret).
 *
 * The bubble reveals on hover and on keyboard focus of the trigger. Most
 * stories set `visible: true` to pin it open so states are visible in the
 * docs grid; see the `Interactive` story for the real hover/focus behaviour.
 */
const meta: Meta<Tooltip> = {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=661-6548',
    },
  },
  argTypes: {
    text: { control: 'text', description: 'Main hint line (Figma "tooltip text")' },
    secondaryText: {
      control: 'text',
      description: 'Optional muted line shown above the main line (Figma "secondary text")',
    },
    icon: { control: 'boolean', description: 'Show the trailing open-in icon' },
    placement: {
      control: 'select',
      options: [
        'top',
        'top-start',
        'top-end',
        'bottom',
        'bottom-start',
        'bottom-end',
        'left',
        'left-start',
        'left-end',
        'right',
        'right-start',
        'right-end',
      ],
      description: 'Which side/alignment the bubble opens on, relative to the trigger',
    },
    visible: { control: 'boolean', description: 'Pin the bubble open (ignores hover/focus)' },
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:64px;">
        <app-tooltip [text]="text" [secondaryText]="secondaryText" [icon]="icon" [placement]="placement" [visible]="visible">
          <button type="button" style="height:32px; padding:0 12px; border:1px solid #d6d8db; border-radius:8px; background:#fff; cursor:pointer;">Trigger</button>
        </app-tooltip>
      </div>
    `,
  }),
};
export default meta;
type Story = StoryObj<Tooltip>;

// ─── DEFAULT ───────────────────────────────────────────────────────────
export const Default: Story = {
  args: { text: 'tooltip text', placement: 'top', visible: true },
};

// ─── CONTENT VARIANTS ──────────────────────────────────────────────────
export const WithSecondaryText: Story = {
  args: { text: 'tooltip text', secondaryText: 'secondary text', placement: 'top', visible: true },
};
export const WithIcon: Story = {
  args: { text: 'Open in new tab', icon: true, placement: 'top', visible: true },
};
export const Full: Story = {
  args: {
    text: 'Open in new tab',
    secondaryText: 'secondary text',
    icon: true,
    placement: 'top',
    visible: true,
  },
};

// ─── INTERACTIVE (real hover / keyboard-focus behaviour) ────────────────
export const Interactive: Story = {
  args: { text: 'Now with details', placement: 'top' },
  parameters: {
    docs: { description: { story: 'Hover the trigger, or Tab to it, to reveal the tooltip.' } },
  },
};

// ─── PLACEMENTS — four sides ───────────────────────────────────────────
const anchor = (placement: string) => `
  <app-tooltip text="tooltip text" placement="${placement}" [visible]="true">
    <span style="display:inline-flex; align-items:center; justify-content:center; width:88px; height:36px; border:1px dashed #b9bbc2; border-radius:8px; font:13px Inter; color:#656975;">${placement}</span>
  </app-tooltip>
`;

export const Placements: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The four base sides. Pick the side with the most free space so the bubble does not clip against a viewport edge.',
      },
    },
  },
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:72px 120px; padding:80px;">
        ${anchor('top')}
        ${anchor('bottom')}
        ${anchor('left')}
        ${anchor('right')}
      </div>
    `,
  }),
};

// ─── PLACEMENTS — all 12 alignments ────────────────────────────────────
export const AllPlacements: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each side also has -start / center / -end alignment — 12 anchor points total. Use -start/-end when the trigger sits near a viewport edge and the centered bubble would overflow.',
      },
    },
  },
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:80px 140px; padding:96px;">
        ${anchor('top-start')}${anchor('top')}${anchor('top-end')}
        ${anchor('bottom-start')}${anchor('bottom')}${anchor('bottom-end')}
        ${anchor('left-start')}${anchor('left')}${anchor('left-end')}
        ${anchor('right-start')}${anchor('right')}${anchor('right-end')}
      </div>
    `,
  }),
};

// ─── EDGE CASE — long text stays on one line (w-max) ───────────────────
export const LongText: Story = {
  args: {
    text: 'A longer tooltip that still lays out on a single line',
    placement: 'bottom',
    visible: true,
  },
};
