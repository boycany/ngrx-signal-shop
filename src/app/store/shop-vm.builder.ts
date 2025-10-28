import { CartQuantities } from '../models/cart-quantities.model';
import { ShopVm } from './shop.vm';

export function buildShopVm(
  cartVisible: boolean,
  cartQuantities: CartQuantities,
): ShopVm {
  const cartItemsCount = Object.entries(cartQuantities).length;
  return {
    isCartActive: cartItemsCount > 0,
    isCartVisible: cartVisible,
    cartItemsCount,
  };
}
