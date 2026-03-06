import Navbar from "@/components/layout/Navbar";
import FilterSidebar from "@/components/shop/FilterSidebar";
import ProductCard from "@/components/products/ProductCard";
import { Search } from "lucide-react";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#1A1818] text-white">
      <Navbar />
      
      <div className="pt-24 flex flex-col md:flex-row">
        {/* Filtros */}
        <FilterSidebar />

        {/* Contenido Principal */}
        <section className="flex-1 p-8">
          {/* Buscador Superior */}
          <div className="relative mb-12 max-w-2xl mx-auto">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text" 
              placeholder="BUSCAR PRENDA, MARCA O ESTILO..." 
              className="w-full bg-[#2A2727] border border-white/5 rounded-full py-5 pl-16 pr-8 text-xs font-medium outline-none focus:border-[#C7B9E5]/50 transition-all tracking-widest"
            />
          </div>

          {/* Grilla de Productos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Aquí se mapearán los productos del backend */}
            {/* <ProductCard product={...} /> */}
            <div className="text-center col-span-full py-20 opacity-20">
              <p className="text-[10px] font-black tracking-[0.5em] uppercase">Explorando el archivo Style K-Us...</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}