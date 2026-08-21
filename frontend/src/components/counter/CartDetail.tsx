'use client';

import React from 'react';
import { useSale } from '../context/SaleContext';

export default function CartDetail() {
  const { cart, removeFromCart, updateItemPrice, total } = useSale();

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 flex flex-col justify-between h-[75vh]">
      <div className="space-y-4 flex-1 overflow-y-auto pr-1">
        <h3 className="text-lg font-bold text-white border-b border-gray-700 pb-2">Venta Detalle</h3>
        
        {cart.length === 0 ? (
          <p className="text-gray-500 text-sm text-center pt-10">El carrito está vacío.</p>
        ) : (
          <div className="space-y-3">
            {cart.map((item, index) => (
              <div key={index} className="bg-gray-900 p-3 rounded-lg flex justify-between items-center border border-gray-700">
                <div className="space-y-1">
                  <p className="font-medium text-sm text-white">{item.title}</p>
                  <p className="text-xs text-violet-400 font-mono">Cód: {item.codigo}</p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="relative flex items-center">
                    <span className="absolute left-2.5 text-gray-500 text-sm">$</span>
                    <input
                      type="number"
                      className="w-24 bg-gray-800 border border-gray-700 rounded-lg pl-6 pr-2 py-1 text-right text-sm text-white focus:outline-none focus:border-violet-500"
                      placeholder="0"
                      value={item.finalPrice || ''}
                      onChange={(e) => updateItemPrice(index, Number(e.target.value))}
                    />
                  </div>
                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-gray-500 hover:text-red-400 text-xs transition-colors p-1"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-gray-700 pt-4 mt-4 space-y-4 bg-gray-800">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 font-medium">Total a cobrar:</span>
          <span className="text-2xl font-black text-violet-400">${total.toLocaleString('es-AR')}</span>
        </div>
      </div>
    </div>
  );
}