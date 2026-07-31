import { Component, signal } from '@angular/core';

/**
 * Home — the landing route (`/`). Holds the original scaffold hero so it no
 * longer sits above every routed page; other pages (e.g. `/dashboard`) render
 * on their own via the root `<router-outlet>`.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  protected readonly title = signal('storybook');
}
