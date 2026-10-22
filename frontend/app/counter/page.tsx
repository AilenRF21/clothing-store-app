// app/counter/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { SaleProvider } from '@/components/context/SaleContext';
import CartDetail from './CartDetail';
import FastBotonera from './FastBotonera';
import CheckoutPanel from './CheckoutPanel';

function VistaLogin({ onLoginExitoso }: { onLoginExitoso: (tipo: string) => void }) {
  const [loginCuenta, setLoginCuenta] = useState('');
  const [pinIngresado, setPinIngresado] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginCuenta === 'familiar') {
      if (pinIngresado === '1234') {
        onLoginExitoso('familiar');
      } else {
        alert('Contraseña familiar incorrecta');
      }
    } else if (loginCuenta === 'otro') {
      onLoginExitoso('otro');
    } else {
      alert('Por favor, seleccioná un tipo de cuenta.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 font-sans text-white">
      <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md space-y-6 shadow-2xl">
        <div className="text-center">
          <h2 className="text-xl font-black tracking-tight text-white">VINTAGE PATRICIA</h2>
          <p className="text-xs text-gray-500 mt-1">Acceso al Mostrador Físico</p>
        </div>

        <div className="space-y-3">
          <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">Tipo de Cuenta</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => { setLoginCuenta('familiar'); setPinIngresado(''); }}
              className={`py-3 text-xs font-bold rounded-xl border transition-all ${
                loginCuenta === 'familiar' ? 'bg-violet-600 border-violet-500 text-white shadow-lg' : 'bg-gray-900 border-gray-800 text-gray-400 hover:bg-gray-850'
              }`}
            >
              🏠 Cuenta Familiar
            </button>
            <button
              type="button"
              onClick={() => { setLoginCuenta('otro'); setPinIngresado(''); }}
              className={`py-3 text-xs font-bold rounded-xl border transition-all ${
                loginCuenta === 'otro' ? 'bg-violet-600 border-violet-500 text-white shadow-lg' : 'bg-gray-900 border-gray-800 text-gray-400 hover:bg-gray-850'
              }`}
            >
              🛍️ Otro Acceso
            </button>
          </div>
        </div>

        {loginCuenta === 'familiar' && (
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-violet-400 uppercase tracking-wider block">🔑 Contraseña Familiar</label>
            <input
              type="password"
              value={pinIngresado}
              onChange={(e) => setPinIngresado(e.target.value)}
              placeholder="Ingresá el PIN"
              className="w-full bg-gray-950 border border-gray-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-violet-500"
              required
            />
          </div>
        )}

        <button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold py-3.5 rounded-xl shadow-md transition-all">
          Ingresar al Sistema
        </button>
      </form>
    </div>
  );
}

export default function CounterPage() {
  const [isMontado, setIsMontado] = useState(false);
  const [accesoConcedido, setAccesoConcedido] = useState(false);
  const [sesionTipo, setSesionTipo] = useState('');
  const [fechaHora, setFechaHora] = useState('');

  useEffect(() => {
    setIsMontado(true);
    const actualizarFecha = () => {
      const ahora = new Date();
      setFechaHora(ahora.toLocaleDateString() + ' — ' + ahora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    actualizarFecha();
    const interval = setInterval(actualizarFecha, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!isMontado) {
    return <div className="min-h-screen bg-gray-950 text-white p-6">Cargando mostrador...</div>;
  }

  return (
    <SaleProvider>
      {!accesoConcedido ? (
        <VistaLogin onLoginExitoso={(tipo) => { setSesionTipo(tipo); setAccesoConcedido(true); }} />
      ) : (
        <div className="p-6 bg-gray-950 min-h-screen text-white font-sans">
          
          {/* Cabecera */}
          <div className="max-w-7xl mx-auto border-b border-gray-800 pb-4 mb-6 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">VINTAGE PATRICIA</h1>
              <p className="text-xs text-gray-400">Punto de Venta • Mostrador Físico ({sesionTipo === 'familiar' ? 'Familiar' : 'General'})</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700 text-xs text-violet-400 font-medium">Caja Abierta</span>
              <span className="text-[10px] text-gray-500 font-mono mt-1">{fechaHora}</span>
            </div>
          </div>

          {/* Grilla principal */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Columna Izquierda: Input con desplegable y carga de código */}
            <div className="lg:col-span-7">
              <FastBotonera />
            </div>

            {/* Columna Derecha: Ticket y Cobro */}
            <div className="lg:col-span-5 space-y-6">
              <CartDetail />
              <CheckoutPanel />
            </div>

          </div>
        </div>
      )}
      
    </SaleProvider>
  );
 }