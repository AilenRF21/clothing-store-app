'use client';

import React, { createContext, useContext, useState } from 'react';

// Estructura de cada prenda en el carrito del mostrador
export interface CartItem {
  id: string;
  title: string;
  codigo: string;
  finalPrice: number;
}

interface SaleContextType {
  cart: CartItem[];
  addToCart: (product: any, codigo: string) => void;
  removeFromCart: (index: number) => void;
  updateItemPrice: (index: number, price: number) => void;
  clearCart: () => void;
  total: number;
}

const SaleContext = createContext<SaleContextType | undefined>(undefined);

export function SaleProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Agregar prenda rápido (si no tiene código, se guarda como "GENÉRICO")
  const addToCart = (product: any, codigo: string) => {
    const newItem: CartItem = {
      id: product.id,
      title: product.title,
      codigo: codigo.trim() ? codigo.toUpperCase() : 'GENÉRICO',
      finalPrice: 0, // Inicia en 0 para que las chicas pongan el precio del momento
    };
    setCart((prev) => [...prev, newItem]);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Permite editar el precio directo desde la tablita del carrito
  const updateItemPrice = (index: number, price: number) => {
    setCart((prev) =>
      prev.map((item, i) => (i === index ? { ...item, finalPrice: price } : item))
    );
  };

  const clearCart = () => setCart([]);

  // Suma automática de todos los precios de la grilla
  const total = cart.reduce((sum, item) => sum + item.finalPrice, 0);

  return (
    <SaleContext.Provider
      value={{ cart, addToCart, removeFromCart, updateItemPrice, clearCart, total }}
    >
      {children}
    </SaleContext.Provider>
  );
}

export function useSale() {
  const context = useContext(SaleContext);
  if (!context) throw new Error('useSale debe usarse dentro de un SaleProvider');
  return context;
}