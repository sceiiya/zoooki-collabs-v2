import { createContext, useContext, type ReactNode } from 'react';
import { useCart, useOrders } from '../hooks/useCart';

type CartContextType = ReturnType<typeof useCart> & ReturnType<typeof useOrders>;

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCart();
  const orders = useOrders();

  return (
    <CartContext.Provider value={{ ...cart, ...orders }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}
