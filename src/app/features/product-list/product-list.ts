import { Component, computed, effect, inject, signal } from '@angular/core';
import { ProductCard } from './components/product-card/product-card';
import { ShopStore } from '../../store/shop.store';
import { ProductListStore } from './store/product-list.store';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  providers: [ProductListStore],
})
export class ProductList {
  readonly store = inject(ProductListStore);
}
