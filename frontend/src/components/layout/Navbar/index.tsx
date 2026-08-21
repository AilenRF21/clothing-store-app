"use client";
import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, User, Search } from "lucide-react";

// IMPORTANTE: Asegurate que estos nombres coincidan con tus archivos
import CartDrawer from "./CartDrawer";
import SubMenu from "./SubMenu";
import LoginModal from "./LoginModal"; 

const menuData: Record<string, string[]> = {
  Novedades: ["Recién llegado", "K-Style Trends", "Look Completos"],
  Mujer: ["Remeras y Tops", "Camperas y Abrigos", "Pantalones y Jeans", "Deportivo", "Accesorios", "SALE"],
  Hombre: ["Remeras", "Jeans", "Camperas", "SALE"],
  Niños: ["Kids", "Accesorios"],
};

export default function Navbar() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <nav 
        className="fixed top-0 w-full z-[100]" 
        onMouseLeave={() => setActiveCategory(null)}
      >
        {/* NIVEL 1: BARRA LILA */}
        <div className="bg-brand-lila h-16 flex items-center shadow-md relative z-20">
          <div className="max-w-7xl mx-auto px-6 w-full flex justify-between items-center gap-4">
            
            <Link href="/" className="flex-shrink-0">
              <div className="text-lg font-black text-brand-dark tracking-tighter uppercase italic">
                Style <span className="text-white">K-Us</span>
              </div>
            </Link>

            <div className="hidden lg:flex gap-6 items-center">
              {Object.keys(menuData).map((cat) => (
                <button 
                  key={cat} 
                  onMouseEnter={() => setActiveCategory(cat)}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all py-6 ${
                    activeCategory === cat ? "text-white" : "text-brand-dark/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 text-brand-dark">
              {/* BOTÓN CARRITO */}
              <button onClick={() => setIsCartOpen(true)} className="p-1">
                <ShoppingBag size={20} />
              </button>
              
              {/* BOTÓN LOGIN - FUNCIONALIDAD AQUÍ */}
              <button 
                onClick={() => setIsLoginOpen(true)} 
                className="p-1 border-2 border-brand-dark rounded-full hover:bg-brand-dark hover:text-white transition-colors"
              >
                <User size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* NIVEL 2: SUBMENU */}
        <SubMenu activeCategory={activeCategory} menuData={menuData} />
      </nav>

      {/* COMPONENTES EXTERNOS CON SUS ESTADOS */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}