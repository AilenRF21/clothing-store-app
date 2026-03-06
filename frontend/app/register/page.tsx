"use client";
import { MoveRight, Sparkles, Fingerprint, Mail, Lock } from "lucide-react";
import Link from "next/link";

export default function RegisterStyleKus() {
  return (
    <main className="min-h-screen bg-[#1A1818] flex flex-col md:flex-row overflow-hidden">
      
      {/* --- COLUMNA IZQUIERDA: IDENTIDAD --- */}
      <div className="md:w-1/2 relative bg-[#C7B9E5] p-12 flex flex-col justify-between items-start overflow-hidden">
        {/* Marca de agua tipográfica */}
        <div className="absolute -right-20 top-20 rotate-90 text-[120px] font-black text-black/5 select-none whitespace-nowrap">
          STYLE K-US STYLE K-US
        </div>

        <div className="relative z-10">
          <Link href="/" className="text-black font-black tracking-tighter text-3xl italic">
            STYLE K-US.
          </Link>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-6xl md:text-[100px] font-black text-[#1A1818] leading-[0.85] uppercase tracking-tighter mb-6">
            Llevá <br /> el <br /> mejor <br /> <span className="italic font-light">drop.</span>
          </h1>
          <p className="text-black/70 text-sm font-bold leading-relaxed uppercase tracking-[0.2em]">
            Tu acceso a la mejor selección de <br /> 
            Vintage, Sportswear y Kids.
          </p>
        </div>

        <div className="relative z-10 flex gap-4">
          <div className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center text-black">
            <Sparkles size={20} />
          </div>
          <p className="text-[10px] text-black/60 font-black uppercase self-center tracking-widest leading-tight">
            Curaduría Exclusiva <br /> Buenos Aires, Arg.
          </p>
        </div>
      </div>

      {/* --- COLUMNA DERECHA: FORMULARIO --- */}
      <div className="md:w-1/2 bg-[#1A1818] p-12 md:p-24 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          
          <div className="mb-12">
            <h2 className="text-white text-[10px] font-black tracking-[0.5em] uppercase opacity-40 mb-2">
              Crear Cuenta
            </h2>
            <p className="text-4xl text-white font-extrabold tracking-tighter uppercase">
              Sumate a Style K-Us
            </p>
          </div>

          <form className="space-y-8">
            {/* Input Email */}
            <div className="relative group border-b border-white/10 focus-within:border-[#C7B9E5] transition-all pb-4">
              <label className="flex items-center gap-2 text-[10px] text-gray-500 font-black uppercase tracking-widest mb-3">
                <Mail size={14} /> Correo Electrónico
              </label>
              <input 
                type="email" 
                className="w-full bg-transparent text-xl text-white outline-none placeholder:text-white/5 font-medium" 
                placeholder="tu@email.com" 
              />
            </div>

            {/* Input Password */}
            <div className="relative group border-b border-white/10 focus-within:border-[#C7B9E5] transition-all pb-4">
              <label className="flex items-center gap-2 text-[10px] text-gray-500 font-black uppercase tracking-widest mb-3">
                <Lock size={14} /> Contraseña
              </label>
              <input 
                type="password" 
                className="w-full bg-transparent text-xl text-white outline-none placeholder:text-white/5" 
                placeholder="••••••••" 
              />
            </div>

            {/* Verificación de Humano Sutil */}
            <div className="flex items-center justify-between p-5 rounded-3xl bg-white/5 border border-white/5 group hover:border-[#C7B9E5]/30 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <Fingerprint className="text-[#9B9AD1]" size={20} />
                <span className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">Verificación Humana</span>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded-full accent-[#C7B9E5] cursor-pointer" />
            </div>

            <button className="group flex items-center gap-6 text-white hover:text-[#C7B9E5] transition-all pt-4">
              <span className="text-3xl font-black uppercase tracking-tighter">Registrarme</span>
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#C7B9E5] group-hover:text-black transition-all">
                <MoveRight size={28} />
              </div>
            </button>
          </form>

          {/* Google Login con Style K-Us vibes */}
          <div className="mt-16 pt-8 border-t border-white/5">
            <button className="w-full bg-white text-black py-4 rounded-2xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-[#C7B9E5] transition-all shadow-xl">
               <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" className="w-4 h-4" alt="Google" />
               Registro rápido con Google
            </button>
            <p className="text-center mt-8 text-[9px] text-gray-600 font-bold uppercase tracking-widest">
              ¿Ya tenés cuenta? <Link href="/" className="text-[#9B9AD1] hover:text-white ml-1">Iniciá Sesión</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}