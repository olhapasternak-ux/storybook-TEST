import type { Meta, StoryObj } from '@storybook/angular';
import { Avatar } from './avatar';

const IMG = 'https://i.pravatar.cc/160?img=47';

/**
 * Avatar — user/entity avatar. Mirrors the Figma "Avatar" component set
 * (node 2862:11065): Size (xs → 2xl) × Variant (image / initials / placeholder)
 * × Shape (round / square), plus the boolean `showBadge`. The badge reuses the
 * existing IconBadge dot.
 */
const meta: Meta<Avatar> = {
  title: 'Atoms/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=2862-11065',
    },
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      description: 'Box size (Figma "Size")',
    },
    variant: {
      control: 'inline-radio',
      options: ['image', 'initials', 'placeholder'],
      description: 'Content type (Figma "Variant")',
    },
    shape: {
      control: 'inline-radio',
      options: ['round', 'square'],
      description: 'Round (⚫️) or square (⬛️) (Figma "Shape")',
    },
    showBadge: { control: 'boolean', description: 'Presence dot in the corner (Figma "showBadge")' },
    src: { control: 'text', description: 'Image URL (variant="image")' },
    alt: { control: 'text', description: 'Image alt text (variant="image")' },
    initials: { control: 'text', description: 'Initials (variant="initials")' },
  },
  args: {
    size: 'md',
    variant: 'image',
    shape: 'round',
    showBadge: false,
    src: IMG,
    alt: 'Jane Doe',
    initials: 'AB',
  },
  render: (args) => ({
    props: args,
    template: `<app-avatar [size]="size" [variant]="variant" [shape]="shape"
      [showBadge]="showBadge" [src]="src" [alt]="alt" [initials]="initials" />`,
  }),
};
export default meta;
type Story = StoryObj<Avatar>;

// ─── DEFAULT (matches the Figma example: image, round, badge on) ─────────
export const Default: Story = { args: { showBadge: true } };

// ─── VARIANTS ────────────────────────────────────────────────────────────
export const Image: Story = { args: { variant: 'image', src: IMG } };
export const Initials: Story = { args: { variant: 'initials', initials: 'AB' } };
export const Placeholder: Story = { args: { variant: 'placeholder' } };

// ─── SHAPES ──────────────────────────────────────────────────────────────
export const Round: Story = { args: { shape: 'round' } };
export const Square: Story = { args: { shape: 'square' } };

// ─── WITH BADGE ──────────────────────────────────────────────────────────
export const WithBadge: Story = { args: { showBadge: true } };

// ─── EDGE CASE (broken/missing image falls back to the grey ring) ─────────
export const BrokenImage: Story = {
  args: { variant: 'image', src: 'https://example.invalid/nope.jpg', alt: 'Unavailable' },
};

// ─── SIZE SCALE (every size, per variant) ────────────────────────────────
export const AllSizes: Story = {
  render: () => ({
    props: { img: IMG },
    template: `
      <div style="display:flex; flex-direction:column; gap:24px;">
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="font:600 12px Inter; color:#040711;">Image</div>
          <div style="display:flex; gap:20px; align-items:flex-end;">
            <app-avatar size="xs"  variant="image" [src]="img" />
            <app-avatar size="sm"  variant="image" [src]="img" />
            <app-avatar size="md"  variant="image" [src]="img" />
            <app-avatar size="lg"  variant="image" [src]="img" />
            <app-avatar size="xl"  variant="image" [src]="img" />
            <app-avatar size="2xl" variant="image" [src]="img" />
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="font:600 12px Inter; color:#040711;">Initials</div>
          <div style="display:flex; gap:20px; align-items:flex-end;">
            <app-avatar size="xs"  variant="initials" initials="AB" />
            <app-avatar size="sm"  variant="initials" initials="AB" />
            <app-avatar size="md"  variant="initials" initials="AB" />
            <app-avatar size="lg"  variant="initials" initials="AB" />
            <app-avatar size="xl"  variant="initials" initials="AB" />
            <app-avatar size="2xl" variant="initials" initials="AB" />
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="font:600 12px Inter; color:#040711;">Placeholder</div>
          <div style="display:flex; gap:20px; align-items:flex-end;">
            <app-avatar size="xs"  variant="placeholder" />
            <app-avatar size="sm"  variant="placeholder" />
            <app-avatar size="md"  variant="placeholder" />
            <app-avatar size="lg"  variant="placeholder" />
            <app-avatar size="xl"  variant="placeholder" />
            <app-avatar size="2xl" variant="placeholder" />
          </div>
        </div>
      </div>`,
  }),
};

// ─── VARIANT × SHAPE GRID (mirrors the Figma variant set) ────────────────
export const AllVariants: Story = {
  render: () => ({
    props: { img: IMG },
    template: `
      <div style="display:flex; flex-direction:column; gap:24px;">
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="font:600 12px Inter; color:#040711;">Round — with badge</div>
          <div style="display:flex; gap:20px; align-items:center;">
            <app-avatar variant="image"       shape="round" [src]="img" [showBadge]="true" />
            <app-avatar variant="initials"    shape="round" initials="AB" [showBadge]="true" />
            <app-avatar variant="placeholder" shape="round" [showBadge]="true" />
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="font:600 12px Inter; color:#040711;">Square — with badge</div>
          <div style="display:flex; gap:20px; align-items:center;">
            <app-avatar variant="image"       shape="square" [src]="img" [showBadge]="true" />
            <app-avatar variant="initials"    shape="square" initials="AB" [showBadge]="true" />
            <app-avatar variant="placeholder" shape="square" [showBadge]="true" />
          </div>
        </div>
      </div>`,
  }),
};
