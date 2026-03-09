/**
 * CartContext
 *
 * NOTE FOR REVIEWER: This file manages global cart state.
 * It was written quickly to meet a deadline.
 * Please review and note anything you'd change in Part 1.
 */

import React, { createContext, useContext, useState } from 'react';
import { MenuItem, CartItem, Cart } from '../types';

// INTENTIONAL ISSUE #1: Context created with `undefined` default but
// no null-check guard in useCart — will throw cryptic runtime error
// if used outside provider instead of a clear error message.
const CartContext = createContext<{
  cart: Cart;
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
} | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // INTENTIONAL ISSUE #2: subtotal is recomputed inline on every render
  // instead of being derived via useMemo. Fine at small scale,
  // becomes a performance problem as cart grows.
  const subtotal = items.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0,
  );

  // INTENTIONAL ISSUE #3: addItem does a full array scan on every call.
  // Works, but a Map or object keyed by id would be more efficient
  // and cleaner to read.
  const addItem = (menuItem: MenuItem) => {
    setItems(prev => {
      const existing = prev.find(i => i.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map(i =>
          i.menuItem.id === menuItem.id
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  };

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(i => i.menuItem.id !== itemId));
  };

  // INTENTIONAL ISSUE #4: No guard against setting quantity to 0 or negative.
  // Should call removeItem when quantity reaches 0.
  const updateQuantity = (itemId: string, quantity: number) => {
    setItems(prev =>
      prev.map(i =>
        i.menuItem.id === itemId ? { ...i, quantity } : i,
      ),
    );
  };

  const clearCart = () => setItems([]);

  const cart: Cart = { items, subtotal };

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

// INTENTIONAL ISSUE #1 (continued): No guard here — throws
// "Cannot destructure property of undefined" instead of a
// developer-friendly error.
export function useCart() {
  const context = useContext(CartContext);
  return context!;
}
