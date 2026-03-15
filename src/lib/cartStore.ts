import { CartItem, MenuItem } from './mockData';

export type { CartItem } from './mockData';

const CART_KEY = 'foodio_cart';

/**
 * Cart Store - Only handles cart persistence
 * Authentication is handled by AuthContext + Supabase
 * DO NOT use fake auth here - this was the breaking point
 */

export const getCart = (): CartItem[] => {
  if (!globalThis.window) return [];
  try {
    const raw = globalThis.window.localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveCart = (cart: CartItem[]): void => {
  if (!globalThis.window) return;
  try {
    globalThis.window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    // Silently fail if localStorage is unavailable
  }
};

export const addToCart = (item: MenuItem, quantity = 1): CartItem[] => {
  const cart = getCart();
  const existing = cart.find(c => c.menuItem.id === item.id);
  let updated: CartItem[];
  if (existing) {
    updated = cart.map(c =>
      c.menuItem.id === item.id
        ? { ...c, quantity: c.quantity + quantity }
        : c
    );
  } else {
    updated = [...cart, { menuItem: item, quantity }];
  }
  saveCart(updated);
  return updated;
};

export const removeFromCart = (itemId: string): CartItem[] => {
  const cart = getCart().filter(c => c.menuItem.id !== itemId);
  saveCart(cart);
  return cart;
};

export const updateCartQuantity = (itemId: string, quantity: number): CartItem[] => {
  const cart = getCart();
  let updated: CartItem[];
  if (quantity <= 0) {
    updated = cart.filter(c => c.menuItem.id !== itemId);
  } else {
    updated = cart.map(c =>
      c.menuItem.id === itemId ? { ...c, quantity } : c
    );
  }
  saveCart(updated);
  return updated;
};

export const clearCart = (): void => {
  if (!globalThis.window) return;
  try {
    globalThis.window.localStorage.removeItem(CART_KEY);
  } catch {
    // Silently fail if localStorage is unavailable
  }
};

export const getCartTotal = (cart: CartItem[]): number => {
  return cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
};

export const getCartCount = (cart: CartItem[]): number => {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
};