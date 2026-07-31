import { Component, input, model } from '@angular/core';
import { NavSidebar } from '../nav-sidebar/nav-sidebar';

/**
 * PageLayout — the app shell used across XILO pages. Mirrors the Figma
 * "Default" page frame (Clients — Part 2, node 3576:97032): the
 * {@link NavSidebar} on the left (256px expanded / 56px collapsed, full
 * height) and a white, rounded, bordered **content card** on the right that
 * fills the remaining space.
 *
 * The content card is intentionally **empty** — it's the slot every page
 * fills via `<ng-content>`. The card is inset 4px on the top / right / bottom
 * and sits flush against the sidebar on the left (Figma "content wrapper"
 * `pr-1 py-1`), so it reads as a floating panel with a subtle 5%-black border.
 *
 * Composes the existing `NavSidebar` organism as-is (its nav items, search,
 * notifications and footer are the sidebar's concern, not the layout's).
 * `collapsed` is forwarded two-way so the sidebar's own toggle keeps working;
 * `activeItem` / `orgName` pass straight through. All visuals use @theme
 * tokens via Tailwind.
 */
@Component({
  selector: 'app-page-layout',
  imports: [NavSidebar],
  templateUrl: './page-layout.html',
})
export class PageLayout {
  /** Sidebar collapsed (icon rail) vs expanded. Two-way — the sidebar's toggle flips it. */
  readonly collapsed = model(false);
  /** id of the sidebar row rendered as `current` (`null` = none, matching the Figma frame). */
  readonly activeItem = input<string | null>(null);
  /** Organization/workspace name shown in the sidebar header. */
  readonly orgName = input('Acme Insurance');
}
