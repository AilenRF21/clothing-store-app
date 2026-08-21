'use client';

import React, { useState } from 'react';
import { useSale } from '../context/SaleContext';

const FREQUENT_CLOTHES = [
  { id: 'pijama', title: 'Pantalón de Pijama', category: 'Pantalones' },
  { id: 'cargo', title: 'Pantalón Cargo', category: 'Pantalones' },
  { id: 'conjunto', title: 'Conjunto Deportivo', category: 'Conjuntos' },
  { id: 'remera-over', title: 'Remera Oversize', category: 'Remeras' },
  { id: 'campera-dep', title: 'Campera Deportiva', category: 'Abrigo' },
  { id: 'rompe', title: 'Campera Rompeviento', category: 'Abrigo' },
];

export default function FastBotonera() {
  const { addToCart } = useSale();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [code, setCode] = useState('');

  const handlePress = (item: any) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const handleConfirmAdd = (hasCode: boolean) => {
    addToCart(selectedItem, hasCode ? code : 'GENÉRICO');
    setCode('');
    setModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Frequent Items</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {FREQUENT_CLOTHES.map((item) => (
          <button
            key={item.id}
            onClick={() => handlePress(item)}
            className="bg-gray-800 hover:bg-violet-700 border border-gray-700 hover:border-violet-500 rounded-xl p-4 flex flex-col justify-between items-start transition-all active:scale-95 h-24 text-left group"
          >
            <span className="text-[10px] bg-gray-700 group-hover:bg-violet-600 text-gray-300 group-hover:text-white px-2 py-0.5 rounded transition-colors">
              {item.category}
            </span>
            <span className="font-semibold text-sm mt-2 text-white">{item.title}</span>
          </button>
        ))}
      </div>

      {/* Code assignment modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 border border-gray-700 p-6 rounded-2xl max-w-sm w-full space-y-4">
            <h4 className="text-lg font-bold text-violet-400">¿"{selectedItem?.title}" tiene código?</h4>
            <p className="text-xs text-gray-400">Si viene de los últimos ingresos etiquetados, ponelo acá. Si no, pasalo como genérico.</p>
            
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white uppercase font-mono tracking-widest focus:outline-none focus:border-violet-500"
              placeholder="Ej: A12, P34..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoFocus
            />

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => handleConfirmAdd(false)}
                className="bg-gray-700 hover:bg-gray-600 py-2 rounded-xl text-sm font-semibold text-white transition-colors"
              >
                Es Genérico
              </button>
              <button
                onClick={() => handleConfirmAdd(true)}
                disabled={!code.trim()}
                className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 py-2 rounded-xl text-sm font-semibold text-white transition-colors"
              >
                Asignar Cód
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
