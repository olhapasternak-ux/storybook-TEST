import { Component, signal } from '@angular/core';
import { Avatar } from '../../components/avatar/avatar';
import { Tag, type TagStatus } from '../../components/tag/tag';
import { PageLayout } from '../../components/page-layout/page-layout';

/** One agent row in the "Agents Performance" widget (dummy data). */
interface Agent {
  id: string;
  /** Full name shown as the row title. */
  name: string;
  /** Up to two letters for the avatar (upper-cased by Avatar). */
  initials: string;
  /** Number of tasks processed in the period. */
  tasks: number;
  /** Success rate as a whole percentage (0–100). */
  successRate: number;
}

/**
 * Dashboard — a routed page (`/dashboard`) hosting a single "Agents
 * Performance" widget: a compact list of agents, each with a name, the number
 * of processed tasks and a success-rate badge.
 *
 * Composed from design-system components ({@link Avatar} for each agent,
 * {@link Tag} for the success badge); the card, header and rows use `@theme`
 * tokens via Tailwind utilities (surface / border / text / shadow / radius),
 * with spacing expressed as `gap` per the repo convention.
 */
@Component({
  selector: 'app-dashboard',
  imports: [Avatar, Tag, PageLayout],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  /** Dummy agents rendered in the widget. */
  protected readonly agents = signal<Agent[]>([
    { id: '1', name: 'Sarah Chen', initials: 'SC', tasks: 328, successRate: 96 },
    { id: '2', name: 'Marcus Rivera', initials: 'MR', tasks: 274, successRate: 88 },
    { id: '3', name: 'Aisha Okafor', initials: 'AO', tasks: 190, successRate: 79 },
    { id: '4', name: 'Tom Becker', initials: 'TB', tasks: 142, successRate: 63 },
  ]);

  /** Success-rate colour bucket: green ≥ 90, yellow ≥ 75, red below. */
  protected rateColor(rate: number): TagStatus {
    if (rate >= 90) return 'green';
    if (rate >= 75) return 'yellow';
    return 'red';
  }
}
