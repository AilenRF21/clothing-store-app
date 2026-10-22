'use client';

import React, { useState } from 'react';
import { useSale } from '@/components/context/SaleContext';

const CATALOGO_SUGERENCIAS = [
  'Pantalón de Pijama',
  'Pantalón Cargo',
  'Conjunto Deportivo',
  'Remera Oversize',
  'Campera Deportiva',
  'Campera Rompeviento',
  'Medias Térmicas',
  'Buzo Algodón',
  'Calza Deportiva',
];

export default function FastBotonera() {
  const { addToCart } = useSale();

  const [prenda, setPrenda] = useState('');
  const [codigo, setCodigo] = useState('');
  const [precio, setPrecio] = useState('');
  const [publicadaWeb, setPublicadaWeb] = useState(false);
  const [mostrarOpciones, setMostrarOpciones] = useState(false);

  const sugerenciasFiltradas = prenda.trim() === ''
    ? []
    : CATALOGO_SUGERENCIAS.filter((item) =>
        item.toLowerCase().includes(prenda.toLowerCase())
      );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prenda.trim()) return;

    // Se manda el item con el flag de si está publicada en la web
    addToCart(
      { 
        id: Date.now().toString(), 
        title: `${prenda.trim()}${publicadaWeb ? ' 🌐' : ''}` 
      },
      codigo.trim() || 'GENÉRICO',
      Number(precio) || 0
    );

    setPrenda('');
    setCodigo('');
    setPrecio('');
    setPublicadaWeb(false);
    setMostrarOpciones(false);
  };

  return (
    <div className="w-full bg-[#0d1424] border border-slate-800 p-4 rounded-2xl shadow-xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        
        {/* Fila principal de inputs */}
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch">
          {/* Input de Prenda con autocompletado */}
          <div className="relative flex-1">
            <input
              type="text"
              required
              value={prenda}
              onChange={(e) => {
                setPrenda(e.target.value);
                setMostrarOpciones(true);
              }}
              onFocus={() => setMostrarOpciones(true)}
              placeholder="Escribe la prenda (ej: Remera, Pantalón)..."
              className="w-full bg-[#050811] border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition"
            />

            {mostrarOpciones && prenda.trim() !== '' && (
              <div className="absolute left-0 top-full mt-1.5 w-full bg-[#050811] border border-slate-700 rounded-xl shadow-2xl z-50 max-h-52 overflow-y-auto divide-y divide-slate-800">
                {sugerenciasFiltradas.map((sug) => (
                  <div
                    key={sug}
                    onClick={() => {
                      setPrenda(sug);
                      setMostrarOpciones(false);
                    }}
                    className="px-4 py-2.5 text-xs text-slate-200 hover:bg-slate-800 cursor-pointer transition flex items-center justify-between"
                  >
                    <span>{sug}</span>
                    <span className="text-[10px] text-slate-500 uppercase">Sugerencia</span>
                  </div>
                ))}

                <div
                  onClick={() => setMostrarOpciones(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-violet-400 hover:bg-violet-950/40 cursor-pointer flex items-center gap-1.5"
                >
                  <span>+ Usar:</span>
                  <span className="text-white underline">"{prenda}"</span>
                </div>
              </div>
            )}
          </div>

          {/* Código / SKU */}
                                      {/* Input de Código siempre en Mayúsculas */}
          <div className="w-full sm:w-44">
           <input
          type="text"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value.toUpperCase())}
          placeholder="CÓDIGO / SKU"
          className="w-full bg-[#050811] border border-slate-700 text-white font-mono uppercase placeholder-slate-500 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition"/>
          </div>

          {/* Precio */}
          <div className="w-full sm:w-32">
            <input
              type="number"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="$ Precio"
              className="w-full bg-[#050811] border border-slate-700 text-white placeholder-slate-500 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition"
            />
          </div>

          {/* Botón Agregar */}
          <button
            type="submit"
            className="bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow whitespace-nowrap"
          >
            + Agregar
          </button>
        </div>

        {/* Toggle / Checkbox de Prenda Publicada en Web */}
        <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={publicadaWeb}
              onChange={(e) => setPublicadaWeb(e.target.checked)}
              className="w-4 h-4 rounded bg-[#050811] border-slate-700 text-violet-600 focus:ring-violet-500 focus:ring-offset-gray-900"
            />
            <span className="text-xs text-slate-300">
              🌐 ¿Prenda publicada en la Web? <span className="text-[10px] text-slate-500">(Afecta catálogo online)</span>
            </span>
          </label>
        </div>

      </form>
    </div>
  );
}