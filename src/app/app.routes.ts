import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'budget',
    loadComponent: () => import('./budget/budget.page').then( m => m.BudgetPage)
  },
  {
    path: 'map',
    loadComponent: () => import('./map/map.page').then( m => m.MapPage)
  },
  {
    path: 'trips',
    loadComponent: () => import('./trips/trips.page').then( m => m.TripsPage)
  },
  {
    path: 'trips/create',
    loadComponent: () => import('./trips/create/create.page').then( m => m.CreatePage)
  },
  {
    path: 'trips/details',
    loadComponent: () => import('./trips/details/details.page').then( m => m.DetailsPage)
  },
];
