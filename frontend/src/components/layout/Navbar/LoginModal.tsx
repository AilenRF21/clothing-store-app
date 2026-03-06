"use client";
import { X } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Fondo con desenfoque suave y menos "pesado" */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        onClick={onClose} 
      />
      
      {/* Caja del Modal Estilo Vintage Patricia */}
      <div className="relative bg-[#F8F7F4] w-full max-w-md rounded-[40px] p-10 shadow-2xl overflow-hidden border border-white/20">
        <button 
          onClick={onClose} 
          className="absolute right-8 top-8 text-gray-400 hover:text-black transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-black uppercase tracking-tighter leading-none">
            Bienvenida
          </h2>
          <p className="text-[10px] text-[#9B9AD1] font-bold tracking-[0.3em] uppercase mt-2">
            Style K-US
          </p>
        </div>

        <form className="space-y-4">
          <input 
            type="email" 
            placeholder="EMAIL" 
            className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 text-xs outline-none text-black focus:border-[#C7B9E5] transition-all" 
          />
          <input 
            type="password" 
            placeholder="CONTRASEÑA" 
            className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 text-xs outline-none text-black focus:border-[#C7B9E5] transition-all" 
          />
          
          <button 
            type="submit"
            className="w-full bg-black text-white py-5 rounded-2xl font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-[#9B9AD1] transition-all shadow-xl mt-2"
          >
            Entrar a mi cuenta
          </button>
        </form>
        
        {/* --- OPCIONES ADICIONALES --- */}
        <div className="mt-8 space-y-4">
          <div className="flex justify-between px-2">
            <button className="text-[9px] text-gray-400 font-bold uppercase tracking-widest hover:text-[#C7B9E5] transition-colors">
              ¿Olvidaste la clave?
            </button>
            <button  className="text-[9px]  text-gray-400 font-bold uppercase tracking-widest hover:text-[#C7B9E5] transition-colors">
              Crear cuenta
            </button>
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="flex-shrink mx-4 text-gray-300 text-[9px] font-bold uppercase tracking-widest">O</span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          {/* Botón de Google */}
          <button 
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-100 text-black py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-all"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" className="w-4 h-4" alt="Google" />
            Ingresar con Google
          </button>
        </div>

        {/* --- VERIFICACIÓN DE HUMANO (SIMULADA) --- */}
        <p className="text-center text-[8px] text-gray-300 uppercase mt-8 tracking-widest">
          Protegido por verificación de seguridad
        </p>
      </div>
    </div>
  );
}