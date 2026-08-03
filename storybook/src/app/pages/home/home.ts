import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** One entry in the prototype catalog. */
interface Prototype {
  title: string;
  description: string;
  path: string;
}

/**
 * Home — the landing route (`/`), a simple catalog of every prototype page.
 * Each entry links (via routerLink) to a route registered in app.routes.ts.
 *
 * To add a prototype: create its page + route, then add one entry to
 * `prototypes` below — it appears here automatically.
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  /** Every prototype page. Add a new entry when you add a route. */
  protected readonly prototypes: Prototype[] = [
    { title: 'Dashboard', description: 'Agents Performance overview', path: '/dashboard' },
  ];
}
