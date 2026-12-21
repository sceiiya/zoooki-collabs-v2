import { useState, useEffect, useCallback } from 'react';
import type { CartItem, Product, Order } from '../types';
import { products } from '../data/products';

const CART_STORAGE_KEY = 'zoooki-cart';
const ORDERS_STORAGE_KEY = 'zoooki-orders';

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((productId: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const getCartProducts = useCallback((): (Product & { quantity: number })[] => {
    return cart
      .map(item => {
        const product = products.find(p => p.id === item.productId);
        return product ? { ...product, quantity: item.quantity } : null;
      })
      .filter((item): item is Product & { quantity: number } => item !== null);
  }, [cart]);

  const getTotal = useCallback((): number => {
    return getCartProducts().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [getCartProducts]);

  const isInCart = useCallback((productId: number): boolean => {
    return cart.some(item => item.productId === productId);
  }, [cart]);

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartProducts,
    getTotal,
    isInCart,
    itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
  };
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  const createOrder = useCallback((
    cartItems: CartItem[],
    customerEmail?: string,
    customerName?: string
  ): Order => {
    const orderProducts = cartItems
      .map(item => products.find(p => p.id === item.productId))
      .filter((p): p is Product => p !== null);

    const total = cartItems.reduce((sum, item) => {
      const product = products.find(p => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    const order: Order = {
      id: `order_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      items: cartItems,
      products: orderProducts,
      total,
      status: 'pending',
      customerEmail,
      customerName,
      createdAt: new Date().toISOString(),
    };

    setOrders(prev => [order, ...prev]);
    return order;
  }, []);

  const updateOrderStatus = useCallback((
    orderId: string,
    status: Order['status']
  ) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  }, []);

  const getOrder = useCallback((orderId: string): Order | undefined => {
    return orders.find(order => order.id === orderId);
  }, [orders]);

  return {
    orders,
    createOrder,
    updateOrderStatus,
    getOrder,
  };
}
