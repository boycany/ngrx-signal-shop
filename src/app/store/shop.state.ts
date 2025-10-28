import { ALL_PRODUCTS } from '../data/all-products';
import { CartQuantities } from '../models/cart-quantities.model';
import { Product } from '../models/product.model';

export interface ShopState {
  readonly products: Product[];
  readonly searchWord: string;
  readonly cartQuantities: CartQuantities;
  readonly cartVisible: boolean;
}

export type PersistedShopState = Pick<ShopState, 'cartQuantities'>;

export const initialShopState: ShopState = {
  products: ALL_PRODUCTS,
  searchWord: '',
  cartQuantities: {},
  cartVisible: false,
};
