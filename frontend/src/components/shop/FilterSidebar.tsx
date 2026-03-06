"use client";

const categories = ["Kids", "Vintage", "Sportswear"];
const sizes = ["XL", "L", "M", "S", "Kids"];

export default function FilterSidebar() {
  return (
    <aside className="w-full md:w-64 space-y-10 p-6 bg-[#1A1818] border-r border-white/5">
      {/* Categorías */}
      <div>
        <h3 className="text-[#C7B9E5] text-[10px] font-black tracking-[0.3em] uppercase mb-6">Categorías</h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-transparent accent-[#9B9AD1]" />
              <span className="text-xs text-gray-400 group-hover:text-white transition-colors uppercase tracking-widest">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Talles */}
      <div>
        <h3 className="text-[#C7B9E5] text-[10px] font-black tracking-[0.3em] uppercase mb-6">Talles</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button key={size} className="px-4 py-2 border border-white/10 rounded-xl text-[10px] font-bold hover:bg-white hover:text-black transition-all">
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Precio */}
      <div>
        <h3 className="text-[#C7B9E5] text-[10px] font-black tracking-[0.3em] uppercase mb-6">Rango de Precio</h3>
        <input type="range" min="0" max="100000" className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#9B9AD1]" />
        <div className="flex justify-between mt-2 text-[8px] text-gray-500 font-bold uppercase tracking-widest">
          <span>$0</span>
          <span>$100k+</span>
        </div>
      </div>
    </aside>
  );
}