import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toolbar } from './components/toolbar/toolbar';
import { ProductList } from './features/product-list/product-list';
import { Cart } from './features/cart/cart';
import { ShopStore } from './store/shop.store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Toolbar, ProductList, Cart],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly store = inject(ShopStore);
}
