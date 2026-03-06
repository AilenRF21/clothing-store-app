"use client";
// IMPORTANTE: Solo importamos el Navbar completo, no sus piezas sueltas
import Navbar from "@/components/layout/Navbar"; 
import ProductCard from "@/components/products/ProductCard";
import Footer from "@/components/layout/Footer"; 
import { Leaf, RefreshCw, Star } from 'lucide-react'; 
import ProductCarousel from "@/components/products/ProductCarousel";
import CategoryGrid from "@/components/layout/CategoryGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1A1818] text-white">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[700px] flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
          <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full max-w-[800px] h-[500px]">
            <div className="bg-[#2A2727] rounded-3xl w-full h-full shadow-lg"></div>
            <div className="bg-[#333030] rounded-3xl w-full h-full shadow-lg"></div>
            <div className="bg-[#2A2727] rounded-3xl w-full h-full shadow-lg"></div>
            <div className="bg-[#333030] rounded-3xl w-full h-full shadow-lg"></div>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-5xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-light italic text-white/80 tracking-tight mb-2">Moda circular</h2>
            <h1 className="text-5xl md:text-[85px] font-extrabold text-[#C7B9E5] leading-[0.9] uppercase tracking-tighter drop-shadow-xl">
              Estilo <br /> consciente, <br /> impacto positivo.
            </h1>
            <div className="pt-8">
              <button className="bg-[#9B9AD1] hover:bg-[#8A89C0] text-white px-12 py-4 rounded-full font-bold uppercase text-xs tracking-[0.2em] transition-all shadow-xl">
                Ver Colección
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN DE VALORES --- */}
      <section className="py-24 bg-[#1A1818]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 text-center px-10">
          <ValueCircle Icon={Leaf} title="CONSCIENTE" text="Elegir circular es nuestra forma de cuidar el mundo." />
          <ValueCircle Icon={RefreshCw} title="ESTILO SIN CULPA" text="Prendas únicas con impacto positivo." />
          <ValueCircle Icon={Star} title="PIEZA ÚNICA" text="Cada prenda seleccionada tiene su propia historia." />
        </div>
      </section>
      <CategoryGrid />
        <ProductCarousel />
      <Footer />
    </main>
  );
}

function ValueCircle({ Icon, title, text }: { Icon: any, title: string, text: string }) {
  return (
    <div className="flex flex-col items-center group">
      <div className="w-32 h-32 bg-[#D9D9D9] rounded-full mb-8 flex items-center justify-center group-hover:bg-[#C7B9E5] transition-all">
        <Icon size={48} strokeWidth={1} className="text-[#1A1818]" />
      </div>
      <h3 className="font-bold tracking-[0.2em] text-sm mb-4 uppercase text-[#C7B9E5]">{title}</h3>
      <p className="text-base text-gray-400 leading-relaxed max-w-[280px]">{text}</p>
    </div>
  );
}

