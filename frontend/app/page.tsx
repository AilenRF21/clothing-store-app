"use client";
import React from 'react';
import Navbar from "@/components/layout/Navbar"; 
import Footer from "@/components/layout/Footer"; 
import CategoryGrid from "@/components/layout/CategoryGrid";
import ProductCarousel from "@/components/products/ProductCarousel";
import { Star, ArrowRight } from 'lucide-react';

// --- ICONOS PERSONALIZADOS (SVG ESTILO ONE-LINE) ---

// Icono CONSCIENTE: Percha con Hoja
const HangerLeafIcon = ({ size = 24, ...props }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 2a2.5 2.5 0 0 1 2.5 2.5c0 1.5-1.5 2-2.5 3.5" />
    <path d="M2 17c2-1 4-2 10-2s8 1 10 2" />
    <path d="M7 16c0-3 2-5 5-5s3 2 3 5" className="opacity-40" />
    <path d="M9.5 13.5c1-1 3.5-1 4.5 0" />
    <path d="M12 11v2.5" />
  </svg>
);

// Icono ESTILO SIN CULPA: Prenda con Círculo
const ShirtRefreshIcon = ({ size = 24, ...props }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 4h6l3 2v3h-2v11H8V9H6V6l3-2z" />
    <path d="M12 8a6 6 0 1 0 5 3.5" strokeDasharray="2 2" />
    <path d="m15 11 2.5.5.5-2.5" />
  </svg>
);

// --- DATOS DE PRODUCTOS ---
const MOCK_PRODUCTS = [
  { id: 1, name: "Tapado Vintage Wool", price: 45000, category: "Abrigos", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1974", isNew: true },
  { id: 2, name: "Blazer de Lino", price: 32000, category: "Sacos", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2072", isNew: false },
  { id: 3, name: "Jean Classic 90s", price: 28000, category: "Pantalones", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1974", isNew: true },
  { id: 4, name: "Camisa Oversize", price: 15000, category: "Camisas", image: "https://images.unsplash.com/photo-1598033129183-c4f50c717658?q=80&w=1974", isNew: false }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark text-white selection:bg-brand-lila">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen md:min-h-[800px] flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070" 
            alt="Fondo Style"
            className="w-full h-full object-cover opacity-30 md:opacity-40" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-transparent to-brand-dark"></div>
        </div>

        <div className="relative z-20 w-full max-w-5xl pt-20 md:pt-0">
          <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
            <h2 className="text-2xl md:text-4xl font-light italic text-brand-lila tracking-tight mb-2">Moda circular</h2>
            <h1 className="text-5xl md:text-[85px] font-extrabold text-white leading-[0.95] md:leading-[0.9] uppercase tracking-tighter drop-shadow-2xl">
              Estilo <br /> consciente, <br /> impacto positivo.
            </h1>
            <div className="pt-10">
              <button className="w-full md:w-auto bg-brand-lila hover:bg-brand-lila-light text-brand-dark px-12 py-5 rounded-full font-black uppercase text-[10px] tracking-[0.2em] transition-all hover:shadow-lila-glow active:scale-95">
                Ver Colección
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN PIEZAS ÚNICAS --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-brand-lila text-[10px] font-black uppercase tracking-[0.3em]">Nuestra selección</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mt-2 text-white">Piezas Únicas</h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-lila hover:text-white transition-colors">
            Explorar todo <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {MOCK_PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[40px] bg-brand-dark-soft mb-6 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 border border-white/5">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                {product.isNew && (
                  <span className="absolute top-5 left-5 bg-brand-lila text-brand-dark text-[8px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">New</span>
                )}
              </div>
              <p className="text-brand-lila/50 text-[9px] font-black uppercase tracking-widest mb-1">{product.category}</p>
              <h3 className="text-white text-[11px] font-black uppercase tracking-widest mb-2 group-hover:text-brand-lila transition-colors leading-tight">
                {product.name}
              </h3>
              <p className="text-white font-bold text-sm tracking-tight">${product.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECCIÓN DE VALORES --- */}
      <section className="py-24 bg-brand-dark border-t border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-center px-10">
          <ValueCircle 
            Icon={HangerLeafIcon} 
            title="CONSCIENTE" 
            text="Elegir circular es nuestra forma de cuidar el mundo." 
          />
          <ValueCircle 
            Icon={ShirtRefreshIcon} 
            title="ESTILO SIN CULPA" 
            text="Prendas únicas con impacto positivo." 
          />
          <ValueCircle 
            Icon={Star} 
            title="PIEZA ÚNICA" 
            text="Cada prenda seleccionada tiene su propia historia." 
          />
        </div>
      </section>

      <CategoryGrid />
      <ProductCarousel />
      <Footer />
    </main>
  );
}

// COMPONENTE PARA LOS CÍRCULOS DE VALOR
function ValueCircle({ Icon, title, text }: { Icon: any, title: string, text: string }) {
  return (
    <div className="flex flex-col items-center group cursor-default">
      <div className="w-24 h-24 md:w-28 md:h-28 bg-brand-dark-soft border border-brand-lila/10 rounded-full mb-8 flex items-center justify-center group-hover:bg-brand-lila group-hover:shadow-lila-glow transition-all duration-700">
        <Icon size={40} className="text-brand-lila group-hover:text-brand-dark transition-colors duration-500" />
      </div>
      <h3 className="font-black tracking-[0.3em] text-[10px] md:text-[11px] mb-3 uppercase text-brand-lila group-hover:text-white transition-colors">{title}</h3>
      <p className="text-[11px] text-gray-500 leading-relaxed max-w-[220px] font-medium tracking-wide uppercase italic opacity-80">{text}</p>
    </div>
  );
}