import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (product, qty = 1) => {
    const normalized = { ...product, id: product.id ?? product._id };
    setItems((prev) => {
      const found = prev.find((item) => item.id === normalized.id);
      if (found) {
        return prev.map((item) =>
          item.id === normalized.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...normalized, qty }];
    });
  };

  const removeFromCart = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  const updateQty = (id, qty) =>
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, qty) }
          : item
      )
    );

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}
