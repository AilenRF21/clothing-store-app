"use client";
import { useState } from "react"; // Asegúrate de que esta línea esté presente
import Link from "next/link";
import { ShoppingBag, User, Search } from "lucide-react";

// Importaciones de tus componentes modulares
import SubMenu from "./SubMenu";
import CartDrawer from "./CartDrawer";
import LoginModal from "./LoginModal";

// Datos de navegación para Vintage Patricia
const menuData: Record<string, string[]> = {
  Novedades: ["Recién llegado", "K-Style Trends", "Look Completos"],
  Mujer: ["Remeras", "Pantalones", "Abrigos", "SALE"],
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
        className="relative w-full z-50 shadow-sm" 
        onMouseLeave={() => setActiveCategory(null)}
      >
        {/* BARRA SUPERIOR LILA */}
        <div className="bg-soft-lavender py-3 px-6 md:px-12 flex justify-between items-center relative z-30">
          
          <Link href="/">
            <div className="text-xl font-bold text-dark cursor-pointer tracking-tighter">
              Style K-Us
            </div>
          </Link>
          
          {/* BOTONERA PRINCIPAL */}
          <div className="hidden lg:flex gap-8 text-dark font-bold text-[13px] uppercase tracking-wider">
            {Object.keys(menuData).map((cat) => (
              <button 
                key={cat} 
                className="hover:opacity-50 transition-opacity py-2"
                onMouseEnter={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* BUSCADOR E ICONOS */}
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <input 
                type="text" 
                placeholder="¿Qué estás buscando?" 
                className="bg-white/90 text-dark text-xs rounded-full pl-10 pr-4 py-2 w-48 lg:w-64 outline-none shadow-sm focus:ring-1 focus:ring-primary-k" 
              />
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
            
            <div className="flex gap-4 text-dark items-center">
              <button onClick={() => setIsCartOpen(true)} className="hover:scale-110 transition-transform">
                <ShoppingBag size={22} />
              </button>
              
              {/* Botón de Iniciar Sesión que activa el modal */}
              <button 
                onClick={() => setIsLoginOpen(true)} 
                className="hover:scale-110 transition-transform border-l border-dark/10 pl-4"
              >
                <User size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* SUBMENÚ QUE CAE */}
        <SubMenu activeCategory={activeCategory} menuData={menuData} />
      </nav>

      {/* COMPONENTES EMERGENTES */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}