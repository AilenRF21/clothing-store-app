"use client";
import { X, Trash2 } from "lucide-react";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartProps) {
  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} 
        onClick={onClose} 
      />
      <aside className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transform transition-transform duration-500 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b flex justify-between items-center bg-[#f4f4f5]">
            <h2 className="text-lg font-bold text-[#1a1a1a] uppercase">Mi Carrito</h2>
            <button onClick={onClose} className="text-[#1a1a1a] hover:rotate-90 transition-transform">
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 p-6">
             <p className="text-gray-400 text-sm text-center mt-10 italic">Tu carrito está vacío</p>
          </div>
          <div className="p-6 border-t">
            <button className="w-full bg-[#1a1a1a] text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#294a8f] transition-all">Finalizar Pedido</button>
          </div>
        </div>
      </aside>
    </>
  );
}