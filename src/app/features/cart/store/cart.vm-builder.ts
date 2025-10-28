import { CartQuantities } from '../../../models/cart-quantities.model';
import { Product } from '../../../models/product.model';
import { CartItemVm } from '../view-model/cart-item.vm';
import { CartVm } from '../view-model/cart.vm';

export function buildCartVm(
  products: Product[],
  quantities: CartQuantities,
  taxRate: number,
  cartVisible: boolean,
): CartVm {
  const items = buildCartItems();
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * taxRate;
  const isActive = items.length > 0;

  return {
    items,
    subtotal,
    tax,
    itemsCount: items.length,
    total: subtotal + tax,
    isActive,
    isVisible: cartVisible,
    canCheckout: isActive,
  };

  function buildCartItems(): CartItemVm[] {
    const items: CartItemVm[] = [];
    for (const p of products) {
      if (quantities[p.id]) {
        const quantity = quantities[p.id];
        items.push({
          id: p.id,
          name: p.name,
          price: p.unitPrice,
          quantity,
          total: p.unitPrice * quantity,
        });
      }
    }
    return items;
  }
}
