import React from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    // Fondo gris muy claro para que resalten las tarjetas blancas
    <div className="flex min-h-screen bg-[#F8F9FC] text-zinc-800 font-sans">
      
      {/* Sidebar Clara y Elegante */}
      <aside className="w-64 bg-white border-r border-zinc-200 p-6 flex flex-col gap-8 shadow-sm">
        <div className="px-2">
          <h2 className="text-xl font-black tracking-tighter text-purple-600">
            STYLE K-US <span className="text-zinc-400 text-[10px] block font-bold tracking-widest">ADMIN PANEL</span>
          </h2>
        </div>

        <nav className="flex flex-col gap-2">
          {/* Botones con estilo "Pill" y colores suaves */}
          <button className="flex items-center gap-3 p-3 rounded-2xl bg-purple-50 text-purple-600 font-semibold border border-purple-100">
            <span>🏠</span> Dashboard
          </button>
          <button className="flex items-center gap-3 p-3 rounded-2xl hover:bg-zinc-50 text-zinc-500 transition-all">
            <span>👗</span> Inventario
          </button>
          <button className="flex items-center gap-3 p-3 rounded-2xl hover:bg-zinc-50 text-zinc-500 transition-all">
            <span>➕</span> Cargar Drop
          </button>
          <button className="flex items-center gap-3 p-3 rounded-2xl hover:bg-zinc-50 text-zinc-500 transition-all">
            <span>💜</span> Favoritos
          </button>
        </nav>

        {/* Caja de Ganancias en un tono Verde Pastel */}
        <div className="mt-auto p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
          <p className="text-[10px] uppercase text-emerald-600 font-bold mb-1">Caja hoy</p>
          <p className="text-xl font-mono text-emerald-700 font-bold">$85.400</p>
        </div>
      </aside>

      {/* Contenido Principal con aire */}
      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  );
}