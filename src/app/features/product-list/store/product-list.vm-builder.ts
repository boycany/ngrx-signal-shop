import { Product } from '../../../models/product.model';
import { ProductItemVm } from '../view-model/product-item.vm';
import { ProductListVm } from '../view-model/product-list.vm';

export function buildProductListVm(
  products: Product[],
  searchWord: string,
  quantities: Record<string, number>,
): ProductListVm {
  return {
    productItems: buildProductItems(),
  };

  function buildProductItems(): ProductItemVm[] {
    const word = searchWord.trim().toLowerCase();
    return products
      .filter((p) => p.name.toLowerCase().includes(word))
      .map((p) => ({
        ...p,
        quantity: quantities[p.id] ?? 0,
      }));
  }
}
