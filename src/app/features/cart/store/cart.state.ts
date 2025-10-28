export interface CartState {
  readonly taxRate: number;
}

export const initialCartState: CartState = {
  taxRate: 0.08,
};
