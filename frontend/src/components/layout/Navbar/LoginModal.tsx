"use client";
import { X, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState } from "react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isHuman, setIsHuman] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-6">
      {/* Overlay con blur optimizado para mobile */}
      <div className="absolute inset-0 bg-brand-dark/70 backdrop-blur-sm" onClick={onClose} />
      
      {/* Contenedor Modal: Ajustamos el ancho y el padding para mobile */}
      <div className="relative bg-brand-dark w-full max-w-[420px] rounded-[30px] md:rounded-[40px] p-6 md:p-10 shadow-lila-glow border border-white/10 animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto custom-scrollbar">
        
        {/* Botón de cierre más fácil de tocar en mobile */}
        <button onClick={onClose} className="absolute right-5 top-5 md:right-8 md:top-8 text-white/30 hover:text-brand-lila p-2">
          <X size={24} className="md:w-5 md:h-5" />
        </button>

        <div className="text-center mb-6 md:mb-8">
          {/* Tamaño de fuente fluido: 2xl en móvil, 3xl en desktop */}
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter leading-none italic">
            {isRegister ? "Crear Cuenta" : "Bienvenida"}
          </h2>
          <p className="text-[8px] md:text-[10px] text-brand-lila font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase mt-2">Style K-Us</p>
        </div>

        <form className="space-y-3 md:space-y-4" onSubmit={(e) => e.preventDefault()}>
          {isRegister && (
            <input 
              type="text" 
              placeholder="NOMBRE COMPLETO" 
              className="w-full bg-brand-dark-soft border border-white/5 rounded-xl md:rounded-2xl px-5 py-3 md:px-6 md:py-4 text-[9px] md:text-[10px] font-bold tracking-widest outline-none text-white focus:border-brand-lila transition-all" 
            />
          )}

          <input 
            type="email" 
            placeholder="EMAIL" 
            className="w-full bg-brand-dark-soft border border-white/5 rounded-xl md:rounded-2xl px-5 py-3 md:px-6 md:py-4 text-[9px] md:text-[10px] font-bold tracking-widest outline-none text-white focus:border-brand-lila transition-all" 
          />
          
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="CONTRASEÑA" 
              className="w-full bg-brand-dark-soft border border-white/5 rounded-xl md:rounded-2xl px-5 py-3 md:px-6 md:py-4 text-[9px] md:text-[10px] font-bold tracking-widest outline-none text-white focus:border-brand-lila transition-all" 
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-white/20 hover:text-brand-lila"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div 
            onClick={() => setIsHuman(!isHuman)}
            className="flex items-center gap-3 p-3 md:p-4 bg-white/5 rounded-xl md:rounded-2xl border border-white/5 cursor-pointer"
          >
            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${isHuman ? 'bg-brand-lila border-brand-lila' : 'border-white/20'}`}>
              {isHuman && <ShieldCheck size={12} className="text-brand-dark" />}
            </div>
            <span className="text-[7px] md:text-[8px] text-white/50 font-bold uppercase tracking-widest">Confirmar identidad</span>
          </div>
          
          <button 
            disabled={!isHuman}
            className="w-full bg-brand-lila text-brand-dark py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase text-[9px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] active:scale-95 transition-all shadow-lila-glow mt-1 disabled:opacity-30"
          >
            {isRegister ? "Registrarme" : "Entrar"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5 md:my-6">
          <div className="h-[1px] bg-white/5 flex-1"></div>
          <span className="text-[7px] md:text-[8px] font-black text-white/20 uppercase tracking-widest whitespace-nowrap">O continúa con</span>
          <div className="h-[1px] bg-white/5 flex-1"></div>
        </div>

        <button className="w-full bg-white text-brand-dark py-3 md:py-4 rounded-xl md:rounded-2xl font-black uppercase text-[9px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-brand-lila-light transition-all shadow-md">
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="Google" />
          Google
        </button>

        {/* --- SECCIÓN REGÍSTRATE (Responsive y más grande como pediste) --- */}
        <div className="text-center mt-8 md:mt-10">
          <p className="text-[10px] md:text-[11px] font-black tracking-[0.1em] md:tracking-[0.15em] uppercase flex flex-col gap-1 md:gap-2">
            <span className="text-white/30">
              {isRegister ? "¿YA TIENES CUENTA?" : "¿AÚN NO TIENES CUENTA?"}
            </span>
            <button 
              onClick={() => setIsRegister(!isRegister)}
              className="text-brand-lila hover:text-brand-lila-light transition-colors border-b-2 border-brand-lila/20 hover:border-brand-lila pb-1 text-[12px] md:text-[13px] tracking-[0.15em] md:tracking-[0.2em] self-center"
            >
              {isRegister ? "INICIA SESIÓN AQUÍ" : "REGÍSTRATE AHORA"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}