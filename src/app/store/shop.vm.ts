export interface ShopVm {
  readonly isCartActive: boolean; //also means items.length > 0, but we choose to keep it in the state for view model
  readonly isCartVisible: boolean;
  readonly cartItemsCount: number; //total quantity of all items in the cart
}
