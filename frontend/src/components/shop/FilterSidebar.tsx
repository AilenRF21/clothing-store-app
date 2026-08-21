"use client";
import { X } from "lucide-react"; // Importamos para el botón de cerrar en móvil

interface FilterSidebarProps {
  onFilterChange: (type: string, value: string) => void;
  activeFilters: { 
    category: string; 
    size: string; 
  };
  isOpen?: boolean;     // Nueva prop para controlar visibilidad en móvil
  onClose?: () => void; // Nueva prop para cerrar el panel
}

export default function FilterSidebar({ 
  onFilterChange, 
  activeFilters, 
  isOpen, 
  onClose 
}: FilterSidebarProps) {
  
  const categories = ["Kids", "Vintage", "Sportswear"];
  const sizes = ["XL", "L", "M", "S", "Kids"];

  return (
    <>
      {/* Overlay: Oscurece el fondo cuando el filtro está abierto en móvil */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden" 
          onClick={onClose} 
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-80 bg-[#1A1818] p-8 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 md:w-64 md:z-auto md:bg-transparent md:border-r md:border-white/5
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        
        {/* Botón Cerrar (Solo móvil) */}
        <div className="flex justify-between items-center md:hidden mb-8">
          <span className="text-[#C7B9E5] text-[10px] font-black tracking-[0.3em] uppercase">Filtros</span>
          <button onClick={onClose} className="p-2 text-white/50 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Categorías */}
        <div className="mb-12">
          <h3 className="text-[#C7B9E5] text-[10px] font-black tracking-[0.3em] uppercase mb-6 hidden md:block">Categorías</h3>
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="radio" 
                name="category"
                checked={activeFilters?.category === "all"}
                onChange={() => {
                  onFilterChange("category", "all");
                  if(window.innerWidth < 768) onClose?.(); // Cierra al elegir en móvil
                }}
                className="w-4 h-4 accent-[#C7B9E5]" 
              />
              <span className="text-xs text-gray-400 uppercase tracking-widest">Todas</span>
            </label>
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="category"
                  checked={activeFilters?.category === cat}
                  onChange={() => {
                    onFilterChange("category", cat);
                    if(window.innerWidth < 768) onClose?.();
                  }}
                  className="w-4 h-4 accent-[#C7B9E5]" 
                />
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
              <button 
                key={size} 
                type="button"
                onClick={() => {
                  onFilterChange("size", activeFilters?.size === size ? "" : size);
                  if(window.innerWidth < 768) onClose?.();
                }}
                className={`px-4 py-2 border rounded-xl text-[10px] font-bold transition-all ${
                  activeFilters?.size === size 
                  ? "bg-[#C7B9E5] text-black border-[#C7B9E5]" 
                  : "border-white/10 text-white hover:border-white"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}