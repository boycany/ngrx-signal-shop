import { Component, computed, effect, inject, signal } from '@angular/core';
import { ProductCard } from './components/product-card/product-card';
import { ShopStore } from '../../store/shop.store';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  readonly store = inject(ShopStore);
  // readonly products = computed(() => this.store.productListVm().productItems);
}
