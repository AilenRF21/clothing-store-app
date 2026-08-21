export default function AdminDashboard() {
  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-zinc-900">Hola, Ailu 👋</h1>
        <p className="text-zinc-500">Repasemos cómo va el stock de hoy.</p>
      </header>
      
      {/* Tarjetas blancas con sombras muy suaves (Neumorfismo suave) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-zinc-200/50 border border-zinc-100">
          <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mb-4 text-xl">💰</div>
          <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Ventas del mes</p>
          <p className="text-3xl font-black text-zinc-900 mt-1">$142.000</p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-zinc-200/50 border border-zinc-100">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4 text-xl">📦</div>
          <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Prendas en Stock</p>
          <p className="text-3xl font-black text-zinc-900 mt-1">45</p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-zinc-200/50 border border-zinc-100">
          <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center mb-4 text-xl">⭐</div>
          <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Más deseado</p>
          <p className="text-lg font-bold text-zinc-900 mt-1 truncate">Tapado Vintage 90s</p>
        </div>
      </div>
    </div>
  );
}