import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart as apiAddToCart, updateCartItem, removeCartItem } from '../api/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCart({ items: [], totalAmount: 0 });
      return;
    }
    try {
      setLoading(true);
      const res = await getCart();
      setCart(res.data.data);
    } catch (err) {
      console.error("Error fetching cart", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    await apiAddToCart({ productId, quantity });
    await fetchCart();
  };

  const updateQuantity = async (cartItemId, productId, quantity) => {
    await updateCartItem(cartItemId, { productId, quantity });
    await fetchCart();
  };

  const removeItem = async (cartItemId) => {
    await removeCartItem(cartItemId);
    await fetchCart();
  };
  
  const clearCart = () => {
    setCart({ items: [], totalAmount: 0 });
  };

  const value = {
    cart,
    loading,
    addToCart,
    updateQuantity,
    removeItem,
    fetchCart,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
