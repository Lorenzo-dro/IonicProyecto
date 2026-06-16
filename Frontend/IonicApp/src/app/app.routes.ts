import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tab',
    pathMatch: 'full',
  },
  {
    path: 'tab',
    loadComponent: () => import('./pages/tab/tab.page').then( m => m.TabPage),
    children: [
      {
        path: '',
        redirectTo: 'inicio',
        pathMatch: 'full',
      },
      {
        path: 'inicio',
        loadComponent: () => import('./pages/inicio/inicio.page').then( m => m.InicioPage)
      },
      {
        path: 'categorias',
        loadComponent: () => import('./pages/categoria/categorias.page').then(m => m.CategoriasPage)
      },
      {
        path: 'categorias/:name',
        loadComponent: () => import('./pages/categoria/categorias.page').then(m => m.CategoriasPage)
      },
      {
        path: 'buscar',
        loadComponent: () => import('./pages/buscar/buscar.page').then( m => m.BuscarPage)
      },
      {
        path: 'detalle/:id',
        loadComponent: () => import('./pages/detalle/detalle.page').then( m => m.DetallePage)
      }
    ]
  },
  {
    path: 'header',
    loadComponent: () => import('./components/header/header.page').then(m => m.HeaderPage)
  }
];
