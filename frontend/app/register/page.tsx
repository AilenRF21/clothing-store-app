"use client";
import { useState, useEffect } from "react";
import { MoveRight, Sparkles, Fingerprint, Mail, Lock, User, Phone } from "lucide-react";
import Link from "next/link";

export default function RegisterStyleKus() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen bg-brand-dark overflow-x-hidden selection:bg-brand-lila">
      
      {/* SPLASH (Se mantiene igual) */}
      <div className={`fixed inset-0 z-[200] bg-brand-lila flex items-center justify-center transition-all duration-1000 ${showSplash ? "translate-y-0" : "-translate-y-full opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col items-center animate-pulse">
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tighter italic">STYLE K-US.</h1>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-screen">
        
        {/* LADO IZQUIERDO: Adaptado para no romperse en pantallas bajas */}
        <div className="hidden lg:flex lg:w-1/2 bg-brand-lila p-12 xl:p-20 flex-col justify-between items-start relative min-h-screen">
          <div className="absolute -right-10 top-1/4 rotate-90 text-[8vw] font-black text-brand-dark/5 select-none whitespace-nowrap">
            STYLE K-US
          </div>
          
          <Link href="/" className="relative z-10 text-brand-dark font-black tracking-tighter text-2xl italic">STYLE K-US.</Link>

          <div className="relative z-10 my-10">
            <h1 className="text-[6vw] xl:text-[100px] font-black text-brand-dark leading-[0.85] uppercase tracking-tighter">
              Llevá <br /> el <br /> mejor <br /> <span className="italic font-light text-white">drop.</span>
            </h1>
          </div>

          <div className="relative z-10 flex gap-4">
             <div className="w-10 h-10 rounded-full border border-brand-dark/20 flex items-center justify-center text-brand-dark"><Sparkles size={18} /></div>
             <p className="text-[9px] text-brand-dark/60 font-black uppercase tracking-widest leading-tight self-center">Curaduría Exclusiva <br /> Buenos Aires, Arg.</p>
          </div>
        </div>

        {/* LADO DERECHO: Formulario con Scroll Inteligente */}
        <div className="w-full lg:w-1/2 flex flex-col bg-brand-dark h-screen overflow-y-auto custom-scrollbar">
          
          {/* Botón Volver - Menos padding en pantallas bajas */}
          <div className="p-6 lg:p-10 lg:pb-0 shrink-0">
            <Link href="/" className="inline-flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-lila group-hover:text-brand-dark transition-all">
                <MoveRight className="rotate-180" size={18} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-lila">Regresar</span>
            </Link>
          </div>

          {/* Formulario - Ajustado para que no se "pegue" a los bordes */}
          <div className="flex-1 flex items-start lg:items-center justify-center p-6 md:p-12">
            <div className="max-w-md w-full py-8">
              <div className="mb-8">
                <span className="text-brand-lila text-[10px] font-black tracking-[0.5em] uppercase opacity-60">Membership</span>
                <h2 className="text-3xl md:text-5xl text-white font-extrabold tracking-tighter uppercase mt-2">Crear Perfil</h2>
              </div>

              <form className="space-y-4">
                {/* Inputs con altura un poco más reducida para laptops */}
                {[
                  { label: "Nombre Completo", type: "text", icon: <User size={12}/> },
                  { label: "Email", type: "email", icon: <Mail size={12}/> },
                  { label: "WhatsApp", type: "tel", icon: <Phone size={12}/> },
                  { label: "Contraseña", type: "password", icon: <Lock size={12}/> }
                ].map((field) => (
                  <div key={field.label} className="space-y-1">
                    <label className="text-[9px] text-gray-500 font-black uppercase tracking-widest ml-2 flex items-center gap-2">
                      {field.icon} {field.label}
                    </label>
                    <input 
                      type={field.type} 
                      className="w-full bg-brand-dark-soft border border-white/5 rounded-xl px-5 py-3.5 text-[11px] font-bold text-white outline-none focus:border-brand-lila transition-all" 
                    />
                  </div>
                ))}

                <div className="flex items-center justify-between p-4 rounded-2xl bg-brand-dark-soft/50 border border-white/5 group hover:border-brand-lila cursor-pointer mt-4">
                  <div className="flex items-center gap-3">
                    <Fingerprint className="text-brand-violet" size={18} />
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Confirmar Identidad</span>
                  </div>
                  <input type="checkbox" className="w-4 h-4 accent-brand-lila cursor-pointer" />
                </div>

                <button className="w-full bg-brand-lila text-brand-dark py-4 rounded-full font-black uppercase text-[11px] tracking-[0.2em] hover:bg-white transition-all shadow-lila-glow mt-6">
                  Finalizar Registro
                </button>
              </form>

              {/* Footer del Formulario */}
              <div className="mt-8 pt-8 border-t border-white/5 text-center">
                <button className="w-full bg-white text-brand-dark py-3.5 rounded-xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand-lila-light transition-all">
                   <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" className="w-4 h-4" alt="Google" />
                   Google Connect
                </button>
                <p className="mt-6 text-[9px] text-gray-600 font-black uppercase tracking-widest">
                  ¿Ya sos parte? <Link href="/" className="text-brand-lila hover:text-white ml-1">Iniciá Sesión</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}