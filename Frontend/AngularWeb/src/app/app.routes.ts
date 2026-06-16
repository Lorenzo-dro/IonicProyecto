import { Routes } from '@angular/router';
import {ShowlistComponent} from './components/showlist/showlist.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'showlist',
    pathMatch: 'full',
  },
  {
    path: 'showlist',
    component: ShowlistComponent
  },
  {
    path: '**',
    redirectTo: 'showlist',
    pathMatch: 'full'
  }
];
