import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-layout">
      <aside class="sidebar">
        <div class="brand">Admin</div>
        <nav>
          <a routerLink="users" routerLinkActive="active">Quản lý người dùng</a>
          <a routerLink="inventory" routerLinkActive="active">Quản lý kho hàng</a>
          <a routerLink="orders" routerLinkActive="active">Quản lý đơn hàng</a>
          <a routerLink="categories" routerLinkActive="active">Quản lý danh mục</a>
        </nav>
      </aside>
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [
    `
      :host, .admin-layout { height: 100%; display: block; }
      .admin-layout { display: grid; grid-template-columns: 240px 1fr; min-height: 100vh; }
      .sidebar { background: #0f172a; color: #e2e8f0; padding: 20px; }
      .brand { font-weight: 700; font-size: 18px; margin-bottom: 16px; }
      nav { display: flex; flex-direction: column; gap: 8px; }
      nav a { color: #cbd5e1; text-decoration: none; padding: 8px 10px; border-radius: 6px; }
      nav a.active, nav a:hover { background: #1e293b; color: #fff; }
      .content { padding: 24px; }
      h2 { margin: 0 0 16px; }
    `
  ]
})
export class AdminLayoutComponent {}
