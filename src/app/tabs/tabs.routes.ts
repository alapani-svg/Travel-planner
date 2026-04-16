import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'trips',
        loadComponent: () =>
          import('../trips/trips.page').then((m) => m.TripsPage),
      },
      {
        path: 'map',
        loadComponent: () =>
          import('../map/map.page').then((m) => m.MapPage),
      },
      {
        path: 'budget',
        loadComponent: () =>
          import('../budget/budget.page').then((m) => m.BudgetPage),
      },
      {
        path: '',
        redirectTo: '/tabs/trips',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/trips',
    pathMatch: 'full',
  },
];
