import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchInput } from '../../components/search-input/search-input';

/** One entry in the prototype catalog. */
interface Prototype {
  title: string;
  description: string;
  path: string;
}

/**
 * Home — the landing route (`/`), a searchable catalog of every prototype page.
 * Each entry links (via routerLink) to a route registered in app.routes.ts.
 *
 * To add a prototype: create its page + route, then add one entry to
 * `prototypes` below — it appears here automatically.
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, SearchInput],
  templateUrl: './home.html',
})
export class Home {
  /** Current search query (bound to the SearchInput). */
  protected readonly query = signal('');

  /** Every prototype page. Add a new entry when you add a route. */
  private readonly prototypes: Prototype[] = [
    { title: 'Dashboard', description: 'Agents Performance overview', path: '/dashboard' },
  ];

  /** Prototypes filtered by the search query (title / description / path). */
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.prototypes;
    return this.prototypes.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.path.toLowerCase().includes(q),
    );
  });
}
