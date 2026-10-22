'use client';

import React, { createContext, useContext, useState } from 'react';

// Estructura de cada producto en la venta
export interface CartItem {
  id: string;
  title: string;
  codigo: string;
  finalPrice: number;
}

interface SaleContextType {
  cart: CartItem[];
  addToCart: (product: { id: string; title: string }, codigo: string, precio?: number) => void;
  removeFromCart: (index: number) => void;
  updateItemPrice: (index: number, price: number) => void;
  clearCart: () => void;
  total: number;
}

const SaleContext = createContext<SaleContextType | undefined>(undefined);

export function SaleProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Agrega un producto con su código y precio
  const addToCart = (product: { id: string; title: string }, codigo: string, precio: number = 0) => {
    const newItem: CartItem = {
      id: product.id,
      title: product.title,
      codigo: codigo.trim() ? codigo.toUpperCase() : 'GENÉRICO',
      finalPrice: precio,
    };
    setCart((prev) => [...prev, newItem]);
  };

  // Elimina un producto por su posición en la lista
  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Permite cambiar el precio de una fila directamente en el carrito
  const updateItemPrice = (index: number, price: number) => {
    setCart((prev) =>
      prev.map((item, i) => (i === index ? { ...item, finalPrice: price } : item))
    );
  };

  // Vacía el carrito al terminar la venta
  const clearCart = () => setCart([]);

  // Suma automática del total
  const total = cart.reduce((sum, item) => sum + item.finalPrice, 0);

  return (
    <SaleContext.Provider
      value={{ cart, addToCart, removeFromCart, updateItemPrice, clearCart, total }}
    >
      {children}
    </SaleContext.Provider>
  );
}

// Hook personalizado para usar el contexto en cualquier componente
export function useSale() {
  const context = useContext(SaleContext);
  if (!context) throw new Error('useSale debe usarse dentro de un SaleProvider');
  return context;
}