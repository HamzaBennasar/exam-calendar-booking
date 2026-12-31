import { Routes } from '@angular/router';
import { CreneauForm } from './creneaux/creneau-form/creneau-form';
import { CreneauList } from './creneaux/creneau-list/creneau-list';

export const routes: Routes = [
  { path: 'creneaux', component: CreneauForm },
  { path: 'creneaux/liste', component: CreneauList },
];
