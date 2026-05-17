import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage, saveToStorage } from '../../utils/localStorage';
import { getStock } from '../../utils/formatters';

const CART_STORAGE_KEY = 'velocityvault-cart';
const CART_STORAGE_TTL_MS = 2 * 24 * 60 * 60 * 1000;
const initialItems = loadFromStorage(CART_STORAGE_KEY, []);

function calculateTotals(items) {
  const subtotal = items.reduce(
    (total, item) => total + Number(item.price || 0) * item.cartQuantity,
    0
  );
  const totalQuantity = items.reduce((total, item) => total + item.cartQuantity, 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 9.99;

  return {
    subtotal,
    tax,
    shipping,
    total: subtotal + tax + shipping,
    totalQuantity,
  };
}

function syncTotals(state) {
  const totals = calculateTotals(state.items);
  state.subtotal = totals.subtotal;
  state.tax = totals.tax;
  state.shipping = totals.shipping;
  state.total = totals.total;
  state.totalQuantity = totals.totalQuantity;
  saveToStorage(CART_STORAGE_KEY, state.items, { ttlMs: CART_STORAGE_TTL_MS });
}

const initialState = {
  items: initialItems,
  ...calculateTotals(initialItems),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const { product, quantity = 1 } = action.payload;
      const stock = getStock(product);
      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.cartQuantity = Math.min(existing.cartQuantity + quantity, stock);
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: Number(product.price || 0),
          image: product.image,
          quantity: stock,
          cartQuantity: Math.min(quantity, stock),
        });
      }

      syncTotals(state);
    },
    updateQuantity(state, action) {
      const { productId, quantity } = action.payload;
      const item = state.items.find((cartItem) => cartItem.id === productId);

      if (item) {
        item.cartQuantity = Math.max(1, Math.min(quantity, item.quantity));
      }

      syncTotals(state);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => String(item.id) !== String(action.payload));
      syncTotals(state);
    },
    clearCart(state) {
      state.items = [];
      syncTotals(state);
    },
  },
});

export const { addToCart, clearCart, removeFromCart, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
