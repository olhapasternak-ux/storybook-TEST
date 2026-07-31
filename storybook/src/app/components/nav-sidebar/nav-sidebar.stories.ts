import type { Meta, StoryObj } from '@storybook/angular';
import { NavSidebar } from './nav-sidebar';

/** Page-like backdrop so the sidebar reads against real context — Figma's own root frame has no background fill, so this comes purely from the story, not the component. */
const page = (inner: string) => `<div style="background:var(--color-surface-level-1); padding:24px; display:inline-flex; align-items:flex-start; border-radius:8px;">${inner}</div>`;

const meta: Meta<NavSidebar> = {
  title: 'Organisms/NavSidebar',
  component: NavSidebar,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=355-1316',
    },
  },
  argTypes: {
    orgName: { control: 'text', description: 'Organization/workspace name in the header' },
    activeItem: {
      control: 'select',
      options: [null, 'clients', 'tasks', 'dashboard', 'reports', 'forms', 'links', 'masterForms', 'taskHistory', 'analytics', 'workflows', 'settings'],
      description: 'id of the main nav row rendered as "current"',
    },
    notifCount: { control: 'number', description: 'Notification badge count (expanded)' },
    showNotifBadge: { control: 'boolean', description: 'Show the notification indicator (Figma "showNotifBadge")' },
    collapsed: { control: 'boolean', description: 'Collapsed icon-only rail vs expanded layout' },
  },
  render: (args) => ({
    props: args,
    template: page(`<app-nav-sidebar
      style="height:700px; display:block;"
      [orgName]="orgName"
      [activeItem]="activeItem"
      [notifCount]="notifCount"
      [showNotifBadge]="showNotifBadge"
      [collapsed]="collapsed"
    ></app-nav-sidebar>`),
  }),
};
export default meta;
type Story = StoryObj<NavSidebar>;

// ─── DEFAULT (expanded, interactive) ────────────────────────────────────
export const Default: Story = {
  args: { orgName: 'Acme Insurance', activeItem: null, notifCount: 1, showNotifBadge: true, collapsed: false },
};

// ─── COLLAPSED ───────────────────────────────────────────────────────────
export const Collapsed: Story = {
  args: { ...Default.args, collapsed: true },
};

// ─── ACTIVE ITEM (required Navigation-component state — see component-story-template.md) ───
export const WithActiveItem: Story = {
  args: { ...Default.args, activeItem: 'clients' },
};
export const WithActiveItemCollapsed: Story = {
  args: { ...Default.args, activeItem: 'clients', collapsed: true },
};

// ─── WITHOUT NOTIFICATION BADGE ──────────────────────────────────────────
export const WithoutNotifBadge: Story = {
  args: { ...Default.args, showNotifBadge: false },
};

// ─── EDGE CASE — long org name ───────────────────────────────────────────
export const LongOrgName: Story = {
  args: { ...Default.args, orgName: 'A Very Long Organization Name LLC' },
};

// ─── EXPANDED vs COLLAPSED SIDE BY SIDE ──────────────────────────────────
export const ExpandedVsCollapsed: Story = {
  render: () => ({
    template: page(`
      <div style="display:flex; gap:24px; align-items:flex-start;">
        <app-nav-sidebar style="height:700px; display:block;" [activeItem]="'clients'"></app-nav-sidebar>
        <app-nav-sidebar style="height:700px; display:block;" [activeItem]="'clients'" [collapsed]="true"></app-nav-sidebar>
      </div>
    `),
  }),
};
