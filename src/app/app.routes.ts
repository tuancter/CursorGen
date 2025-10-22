import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'admin' },
  {
    path: 'admin',
    loadComponent: () => import('./admin/layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      {
        path: 'home',
        loadComponent: () => import('./admin/home/home-page.component').then(m => m.HomePageComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./admin/users/users-page.component').then(m => m.UsersPageComponent)
      },
      {
        path: 'inventory',
        loadComponent: () => import('./admin/inventory/inventory-page.component').then(m => m.InventoryPageComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('./admin/orders/orders-page.component').then(m => m.OrdersPageComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('./admin/categories/categories-page.component').then(m => m.CategoriesPageComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'admin' }
];
