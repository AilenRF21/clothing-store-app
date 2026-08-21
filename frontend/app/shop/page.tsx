"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import FilterSidebar from "@/components/shop/FilterSidebar";
import { Search, ChevronDown, Loader2, Filter } from "lucide-react";
import { getProducts } from "@/components/services/productService";

export default function ShopPage() {
  // --- ESTADOS ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("newest");
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ category: "all", size: "" });
  
  // 1. Estado para controlar el panel lateral en móviles
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- LÓGICA DE CARGA ---
  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts(searchTerm, sortOrder, filters.category, filters.size);
      setProducts(data);
    } catch (error) {
      console.error("Error en Style K-Us:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadProducts();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, sortOrder, filters]);

  // --- MANEJADORES ---
  const handleFilterChange = (type: string, value: string) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  };

  return (
    <main className="min-h-screen bg-[#1A1818] text-white">
      <Navbar />
      
      <div className="pt-24 flex flex-col md:flex-row">
        {/* 2. Sidebar adaptado: recibe control de apertura y cierre */}
        <FilterSidebar 
          onFilterChange={handleFilterChange} 
          activeFilters={filters}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Contenido Principal */}
        <section className="flex-1 p-4 md:p-8">
          
          {/* 3. Botón de Filtros (Solo visible en móviles) */}
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden w-full mb-6 p-4 bg-[#2A2727] rounded-xl flex justify-between items-center border border-white/5 active:bg-[#C7B9E5] transition-all"
          >
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-[#C7B9E5]" />
              <span className="text-[10px] font-black tracking-widest uppercase">Filtrar y Ordenar</span>
            </div>
            <span className="text-[10px] font-black text-[#C7B9E5] uppercase">{filters.category}</span>
          </button>

          {/* Fila Superior: Buscador y Ordenamiento */}
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-12">
            
            {/* Buscador */}
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="BUSCAR PRENDA, MARCA O ESTILO..." 
                className="w-full bg-[#2A2727] border border-white/5 rounded-full py-4 pl-14 pr-8 text-[10px] font-bold outline-none focus:border-[#C7B9E5]/50 transition-all tracking-widest uppercase"
              />
            </div>

            {/* Menú de Ordenamiento (Se oculta en móvil para usar el del Sidebar o se mantiene simple) */}
            <div className="relative hidden md:flex items-center gap-4">
              <span className="text-[10px] font-black text-gray-500 tracking-widest uppercase">Ordenar por:</span>
              <div className="relative">
                <select 
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="appearance-none bg-[#2A2727] border border-white/5 rounded-xl py-3 pl-6 pr-12 text-[10px] font-bold tracking-widest uppercase outline-none cursor-pointer hover:border-[#C7B9E5]/30 transition-all"
                >
                  <option value="newest">Nuevos Ingresos</option>
                  <option value="price_desc">Mayor Precio</option>
                  <option value="price_asc">Menor Precio</option>
                  <option value="oldest">Más Antiguos</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C7B9E5] pointer-events-none" size={14} />
              </div>
            </div>
          </div>

          {/* 4. Grilla de Productos Dinámica (2 columnas en móvil, 3+ en PC) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {loading ? (
              <div className="text-center col-span-full py-20 opacity-50 flex flex-col items-center">
                <Loader2 className="animate-spin mb-4 text-[#C7B9E5]" size={30} />
                <p className="text-[10px] font-black tracking-[0.5em] uppercase">Sincronizando archivo...</p>
              </div>
            ) : products.length > 0 ? (
                products.map((p: any) => (
                    <div key={p.id} className="border border-white/5 p-4 rounded-2xl bg-[#222] hover:border-[#C7B9E5]/30 transition-all">
                        <div className="aspect-[3/4] bg-[#1A1818] rounded-xl mb-4 overflow-hidden relative">
                           {/* Aquí irá la imagen del producto */}
                           <div className="absolute top-2 left-2 bg-[#C7B9E5] text-black text-[8px] font-black px-2 py-1 rounded-full uppercase">
                             {p.category}
                           </div>
                        </div>
                        <p className="text-[10px] font-bold text-white uppercase truncate mb-1">{p.title}</p>
                        <p className="text-[12px] font-black text-[#C7B9E5]">${p.price}</p>
                    </div>
                ))
            ) : (
              <div className="text-center col-span-full py-20 opacity-20 border-2 border-dashed border-white/5 rounded-3xl mx-4">
                <p className="text-[10px] font-black tracking-[0.5em] uppercase">No se encontraron piezas únicas</p>
                <p className="text-[8px] mt-2 tracking-widest">Intenta con otros filtros o términos de búsqueda</p>
              </div>
            )}
          </div>
          
        </section>
      </div>
    </main>
  );
}