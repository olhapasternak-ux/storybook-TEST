import { Component, input, model, output } from '@angular/core';
import { NavItem } from '../nav-item/nav-item';
import { IconBadge } from '../icon-badge/icon-badge';
import { NavIcon } from './nav-icon';
import { NAV_ICONS, NAV_ITEMS } from './nav-icons-data';

/**
 * NavSidebar — the app shell's sidebar navigation. Mirrors the Figma
 * "nav-sidebar" component (node 355:1316): properties `collapsed` and
 * `showNotifBadge`. Composes `<app-nav-item>` rows (see its own docs for
 * the Default/Hover/Current states) inside a fixed head/search/list/footer
 * shell, matching Figma exactly for both the `collapsed=no` (node
 * 355:1317) and `collapsed=yes` (node 355:1323) variants.
 *
 * Deliberately excludes Figma's "nav-section / space" (nodes 355:1320 /
 * 355:1326) — the workspace switcher row ("Sales" dropdown + "..." more
 * button) — per explicit scope: this component covers the org header,
 * search, notifications, the main nav list, and the footer help action
 * only.
 *
 * The main nav list (Clients … Settings) is hardcoded, matching Figma's
 * own content 1:1 — node 355:1316 is a concrete instance, not a
 * data-driven template with an arbitrary `items` input. `activeItem` picks
 * which row renders as `current`.
 *
 * Every icon (org logo excepted) is reconstructed from Figma's own
 * per-vector SVG exports via the internal `<app-nav-icon>` helper — see
 * `nav-icons-data.ts`. The org logo (`icon/placeholder-logo`) is a plain
 * CSS construct in Figma itself (a purple square + a rotated white-bordered
 * square), not a vector asset, so it's reproduced the same way here.
 */
@Component({
  selector: 'app-nav-sidebar',
  imports: [NavItem, IconBadge, NavIcon],
  templateUrl: './nav-sidebar.html',
})
export class NavSidebar {
  /** Collapsed (icon-only rail) vs expanded layout (Figma `collapsed`). Two-way bindable via [(collapsed)] — the built-in toggle button flips it. */
  readonly collapsed = model(false);
  /** Organization/workspace name shown in the header (Figma's own demo: "Acme Insurance"). */
  readonly orgName = input('Acme Insurance');
  /** id of the `NAV_ITEMS` row to render as `current` (Figma "state=Current"). `null` = no active row, matching Figma's own default frame. */
  readonly activeItem = input<string | null>(null);
  /** Notification count shown in the expanded Notifications row's badge. */
  readonly notifCount = input<number>(1);
  /** Show the notification indicator at all (Figma `showNotifBadge`) — a count pill when expanded, a plain dot when collapsed. */
  readonly showNotifBadge = input(true);

  /** Emitted when the header org/workspace row is clicked. */
  readonly orgMenuClick = output<void>();
  /** Emitted when the search row is clicked. */
  readonly searchClick = output<void>();
  /** Emitted when the notifications row is clicked. */
  readonly notificationsClick = output<void>();
  /** Emitted with the row's id when a main nav item is clicked. */
  readonly itemClick = output<string>();
  /** Emitted when the footer help action is clicked. */
  readonly helpClick = output<void>();

  protected readonly icons = NAV_ICONS;
  protected readonly navItems = NAV_ITEMS;

  protected toggleCollapsed(): void {
    this.collapsed.set(!this.collapsed());
  }
}
