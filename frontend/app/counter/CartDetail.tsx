'use client';

import React from 'react';
import { useSale } from '@/components/context/SaleContext';

export default function CartDetail() {
  const { cart, removeFromCart, updateItemPrice } = useSale();

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Detalle del Ticket
        </h3>
        <span className="text-xs text-violet-400 bg-gray-800 px-2 py-0.5 rounded border border-gray-700">
          {cart.length} artículos
        </span>
      </div>

      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
        {cart.length === 0 ? (
          <p className="text-xs text-gray-500 text-center py-8">
            No hay productos cargados en esta venta.
          </p>
        ) : (
          cart.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-950 border border-gray-800"
            >
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-[11px] font-mono text-violet-400">Cód: {item.codigo}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-500">$</span>
                  <input
                    type="number"
                    value={item.finalPrice === 0 ? '' : item.finalPrice}
                    onChange={(e) => updateItemPrice(index, Number(e.target.value) || 0)}
                    placeholder="0"
                    className="w-20 bg-gray-900 border border-gray-800 rounded-lg px-2 py-1 text-right text-xs text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(index)}
                  className="text-gray-500 hover:text-red-400 text-xs px-1"
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}