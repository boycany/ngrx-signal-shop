import { Component, computed, inject, input } from '@angular/core';
import { ProductItemVm } from '../../view-model/product-item.vm';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Ranking } from '../ranking/ranking';
import { ProductListStore } from '../../store/product-list.store';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, MatButtonModule, Ranking],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  readonly store = inject(ProductListStore);
  readonly product = input.required<ProductItemVm>();
  readonly image = computed(() => `images/${this.product().id}-min.png`);
  readonly isInCart = computed(() => this.product().quantity > 0);
}
