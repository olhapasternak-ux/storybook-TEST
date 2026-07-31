import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { PageLayout } from './page-layout';
import { NavSidebar } from '../nav-sidebar/nav-sidebar';

/**
 * PageLayout — the app shell used across XILO pages: the `NavSidebar` on the
 * left + an empty, rounded content card on the right that every page fills.
 * Mirrors the Figma "Default" page frame (node 3576:97032). The main area is
 * intentionally empty for now.
 */
const meta: Meta<PageLayout> = {
  title: 'Templates/PageLayout',
  component: PageLayout,
  decorators: [moduleMetadata({ imports: [NavSidebar] })],
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vEHibroPpKxZjPevHrhu1p/Clients---Part-2?node-id=3576-97032',
    },
  },
  argTypes: {
    collapsed: { control: 'boolean', description: 'Sidebar collapsed (icon rail) vs expanded' },
    activeItem: {
      control: 'select',
      options: [null, 'clients', 'tasks', 'dashboard', 'reports', 'forms', 'links', 'masterForms', 'taskHistory', 'analytics', 'workflows', 'settings'],
      description: 'id of the sidebar row rendered as "current"',
    },
    orgName: { control: 'text', description: 'Organization/workspace name in the sidebar header' },
  },
  args: { collapsed: false, activeItem: null, orgName: 'Acme Insurance' },
  render: (args) => ({
    props: args,
    // 100vh wrapper so the full-height shell reads correctly in the canvas.
    template: `
      <div style="height:100vh;">
        <app-page-layout [collapsed]="collapsed" [activeItem]="activeItem" [orgName]="orgName"></app-page-layout>
      </div>
    `,
  }),
};
export default meta;
type Story = StoryObj<PageLayout>;

// ─── DEFAULT — empty main area ──────────────────────────────────────────
/** The layout with an empty content card — the starting point for any page. */
export const Default: Story = {};

// ─── ACTIVE ITEM ────────────────────────────────────────────────────────
/** A selected nav row (e.g. Clients) marked `current`. */
export const WithActiveItem: Story = { args: { activeItem: 'clients' } };

// ─── COLLAPSED RAIL ─────────────────────────────────────────────────────
/** The sidebar collapsed to the icon rail; the content card widens to fill. */
export const CollapsedSidebar: Story = { args: { collapsed: true, activeItem: 'clients' } };

// ─── WITH SAMPLE CONTENT (projected) ────────────────────────────────────
/** Content projects into the main card via `<ng-content>` (empty by default). */
export const WithContent: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="height:100vh;">
        <app-page-layout [collapsed]="collapsed" [activeItem]="activeItem" [orgName]="orgName">
          <div style="padding:24px;">
            <div class="text-h3 text-text">Clients</div>
            <p class="text-body-md text-text-secondary" style="margin-top:8px;">Page content goes here.</p>
          </div>
        </app-page-layout>
      </div>
    `,
  }),
  args: { activeItem: 'clients' },
};
