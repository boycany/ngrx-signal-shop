import { computed, inject } from '@angular/core';
import {
  signalStore,
  withComputed,
  withMethods,
  withProps,
  withState,
} from '@ngrx/signals';
import { initialCartState } from './cart.state';
import { ShopStore } from '../../../store/shop.store';
import { buildCartVm } from './cart.vm-builder';
import { incrementQuantity } from '../../../store/shop.updaters';

export const CartStore = signalStore(
  withState(initialCartState),
  withProps((_) => ({
    _shopStore: inject(ShopStore),
  })),
  withMethods((store) => ({
    hideCart: store._shopStore.hideCart,
    checkoutCart: store._shopStore.checkoutCart,
    incrementQuantity: store._shopStore.incrementQuantity,
    decrementQuantity: store._shopStore.decrementQuantity,
  })),
  withComputed((store) => ({
    vm: computed(() =>
      buildCartVm(
        store._shopStore.products(),
        store._shopStore.cartQuantities(),
        store.taxRate(),
        store._shopStore.cartVisible(),
      ),
    ),
  })),
);
