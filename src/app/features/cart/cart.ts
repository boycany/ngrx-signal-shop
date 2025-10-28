import { Component, inject, signal } from '@angular/core';
import { CartItemVm } from './view-model/cart-item.vm';
import { CurrencyPipe } from '@angular/common';
import { CartItem } from './components/cart-item/cart-item';
import { MatButtonModule } from '@angular/material/button';
import { ShopStore } from '../../store/shop.store';
import { CartStore } from './store/cart.store';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, CartItem, MatButtonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
  providers: [CartStore],
})
export class Cart {
  readonly store = inject(CartStore);
}
