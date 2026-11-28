import type { CartItem } from '../types';

export interface CartState {
  items: CartItem[];
  couponCode: string | null;
}

export type CartAction =
  | { type: 'add'; productId: string; quantity?: number }
  | { type: 'setQuantity'; productId: string; quantity: number }
  | { type: 'remove'; productId: string }
  | { type: 'applyCoupon'; code: string }
  | { type: 'clearCoupon' }
  | { type: 'clear' };

export const initialCartState: CartState = { items: [], couponCode: null };

export const MAX_QUANTITY_PER_LINE = 99;

function clamp(quantity: number): number {
  return Math.max(0, Math.min(MAX_QUANTITY_PER_LINE, Math.floor(quantity)));
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const quantity = clamp(action.quantity ?? 1);
      const existing = state.items.find((item) => item.productId === action.productId);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.productId === action.productId
              ? { ...item, quantity: clamp(item.quantity + quantity) }
              : item,
          ),
        };
      }
      return { ...state, items: [...state.items, { productId: action.productId, quantity }] };
    }
    case 'setQuantity': {
      const quantity = clamp(action.quantity);
      if (quantity === 0) {
        return { ...state, items: state.items.filter((item) => item.productId !== action.productId) };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.productId === action.productId ? { ...item, quantity } : item,
        ),
      };
    }
    case 'remove':
      return { ...state, items: state.items.filter((item) => item.productId !== action.productId) };
    case 'applyCoupon':
      return { ...state, couponCode: action.code.trim().toUpperCase() };
    case 'clearCoupon':
      return { ...state, couponCode: null };
    case 'clear':
      return initialCartState;
    default:
      return state;
  }
}
