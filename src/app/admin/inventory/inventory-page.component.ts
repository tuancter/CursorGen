import { Component } from '@angular/core';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  template: `
    <h2>Quản lý kho hàng</h2>
    <p>Quản lý tồn kho, nhập/xuất kho, cập nhật số lượng.</p>
  `,
  styles: [
    `:host { display: block; }`
  ]
})
export class InventoryPageComponent {}
