"use client";
import { X, ShoppingBag } from "lucide-react";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartProps) {
  return (
    <>
      {/* Overlay con desenfoque */}
      <div 
        className={`fixed inset-0 bg-black/60 z-[100] transition-opacity duration-300 ${isOpen ? "opacity-100 visible backdrop-blur-sm" : "opacity-0 invisible"}`} 
        onClick={onClose} 
      />
      
      {/* Drawer - Cambiado bg-[#1A1818] por bg-brand-dark */}
      <aside className={`fixed right-0 top-0 h-full w-full max-w-md bg-brand-dark z-[110] shadow-lila-glow transform transition-transform duration-500 border-l border-white/5 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col h-full">
          
          {/* Header - Cambiado bg-[#222]/50 por bg-brand-dark-soft/50 */}
          <div className="p-8 border-b border-white/5 flex justify-between items-center bg-brand-dark-soft/50">
            <div className="flex items-center gap-3">
              {/* Icono con tu lila de marca */}
              <ShoppingBag size={18} className="text-brand-lila" />
              <h2 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Tu Archivo</h2>
            </div>
            <button onClick={onClose} className="text-white/30 hover:text-brand-lila transition-all hover:rotate-90">
              <X size={20} />
            </button>
          </div>

          {/* Contenido Vacío - Usando brand-dark-soft */}
          <div className="flex-1 p-8 flex flex-col items-center justify-center">
             <div className="w-20 h-20 bg-brand-dark-soft rounded-full flex items-center justify-center mb-6 opacity-40">
                <ShoppingBag size={32} className="text-brand-violet" />
             </div>
             <p className="text-white/20 text-[10px] font-black uppercase tracking-widest text-center">El carrito está vacío</p>
             <p className="text-brand-lila-light/20 text-[8px] mt-2 uppercase tracking-widest">Explora piezas únicas de Kids y Sportswear</p>
          </div>

          {/* Footer - Botón con tu lila y hover en violeta */}
          <div className="p-8 border-t border-white/5 bg-brand-dark-soft/30">
            <div className="flex justify-between mb-6">
              <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Subtotal</span>
              <span className="text-[10px] font-black text-white uppercase tracking-widest">$0.00</span>
            </div>
            <button className="w-full bg-brand-lila text-brand-dark py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-brand-violet hover:scale-[1.02] transition-all shadow-lila-glow">
              Finalizar Pedido
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}