import { Routes } from '@angular/router';
import { ActivitiesPage } from './pages/activities-page/activities-page';
import { MonitorsPage } from './pages/monitors-page/monitors-page';

export const routes: Routes = [
  { path: '', redirectTo: 'actividades', pathMatch: 'full' },
  { path: 'actividades', component: ActivitiesPage },
  { path: 'monitores', component: MonitorsPage },
];
