'use client';

import React, { useState, useEffect } from 'react';
import { SaleProvider } from '../../src/components/context/SaleContext';
import CartDetail from '../../src/components/counter/CartDetail';

// =========================================================
// 1. COMPONENTE: PANTALLA DE ACCESO (LOGIN)
// =========================================================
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
    <div className="min-h-screen bg-gray-955 flex items-center justify-center p-4 font-sans text-white">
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
                loginCuenta === 'familiar' ? 'bg-violet-600 border-violet-500 text-white shadow-lg' : 'bg-gray-955 border-gray-800 text-gray-400 hover:bg-gray-900'
              }`}
            >
              🏠 Cuenta Familiar
            </button>
            <button
              type="button"
              onClick={() => { setLoginCuenta('otro'); setPinIngresado(''); }}
              className={`py-3 text-xs font-bold rounded-xl border transition-all ${
                loginCuenta === 'otro' ? 'bg-violet-600 border-violet-500 text-white shadow-lg' : 'bg-gray-955 border-gray-800 text-gray-400 hover:bg-gray-900'
              }`}
            >
              🛍️ Otro Acceso
            </button>
          </div>
        </div>

        {loginCuenta === 'familiar' && (
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-red-400 uppercase tracking-wider block">🔑 Contraseña Familiar</label>
            <input
              type="password"
              value={pinIngresado}
              onChange={(e) => setPinIngresado(e.target.value)}
              placeholder="Ingresá el PIN"
              className="w-full bg-gray-955 border border-gray-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-violet-500"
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

// =========================================================
// 2. COMPONENTE PRINCIPAL: MOSTRADOR DE CAJA
// =========================================================
export default function CounterPage() {
  const [isMontado, setIsMontado] = useState(false);
  const [accesoConcedido, setAccesoConcedido] = useState(false);
  const [sesiónTipo, setSesiónTipo] = useState('');

  // Estados de la Prenda
  const [articulo, setArticulo] = useState('');
  const [codigo, setCodigo] = useState('');
  const [precio, setPrecio] = useState('');
  
  // Estados de Métodos de Pago
  const [efectivo, setEfectivo] = useState('');
  const [transferencia, setTransferencia] = useState('');
  const [destinoTransferencia, setDestinoTransferencia] = useState('');
  const [fechaHora, setFechaHora] = useState('');

  // Base de datos local interna con los items para el autocompletado del input
  const baseProductos = [
    { nombre: 'Pantalón de Pijama', idDefecto: 'PAN-PIJ' },
    { nombre: 'Pantalón Cargo', idDefecto: 'PAN-CRG' },
    { nombre: 'Conjunto Deportivo', idDefecto: 'CONJ-DEP' },
    { nombre: 'Remera Oversize', idDefecto: 'REM-OVZ' },
    { nombre: 'Campera Deportiva', idDefecto: 'CAMP-DEP' },
    { nombre: 'Campera Rompeviento', idDefecto: 'CAMP-RMP' },
  ];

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
    return <div className="min-h-screen bg-gray-955 text-white p-6">Cargando mostrador...</div>;
  }

  const handleLoginExitoso = (tipo: string) => {
    setSesiónTipo(tipo);
    setAccesoConcedido(true);
  };

  // 🔥 LÓGICA INTELIGENTE: Detecta si lo escrito en el Input coincide con un producto para auto-cargar el ID
  const handleArticuloChange = (valorInput: string) => {
    setArticulo(valorInput);
    
    // Busca si lo que escribió coincide exactamente con una de nuestras opciones
    const productoEncontrado = baseProductos.find(
      (p) => p.nombre.toLowerCase() === valorInput.toLowerCase()
    );

    if (productoEncontrado) {
      setCodigo(productoEncontrado.idDefecto); // Autocarga el ID correspondiente
    }
  };

  const handleAgregarProducto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!articulo || !precio) {
      alert("Completá el nombre del artículo y el precio.");
      return;
    }
    console.log("Producto agregado:", { articulo, codigo: codigo || 'SIN-ID', precio: parseFloat(precio) });
    setArticulo(''); setCodigo(''); setPrecio('');
  };

  const montoTransferencia = parseFloat(transferencia) || 0;
  const totalRegistrar = (parseFloat(efectivo) || 0) + (parseFloat(transferencia) || 0);

  if (!accesoConcedido) {
    return <VistaLogin onLoginExitoso={handleLoginExitoso} />;
  }

  return (
    <SaleProvider>
      <div className="p-6 bg-gray-900 min-h-screen text-white font-sans">
        
        {/* CABECERA */}
        <div className="max-w-7xl mx-auto border-b border-gray-800 pb-4 mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">VINTAGE PATRICIA</h1>
            <p className="text-xs text-gray-400">Punto de Venta • Mostrador Físico ({sesiónTipo === 'familiar' ? 'Familiar' : 'General'})</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700 text-xs text-violet-400 font-medium">Caja Abierta</span>
            <span className="text-[10px] text-gray-500 font-mono mt-1">{fechaHora}</span>
          </div>
        </div>

        {/* CUERPO DEL MOSTRADOR */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* COLUMNA IZQUIERDA: INGRESO CON LISTA INTERNA */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 space-y-4 shadow-xl">
              <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider border-b border-gray-700 pb-2">
                Ingreso Rápido de Registro
              </h3>
              
              <form onSubmit={handleAgregarProducto} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                {/* INPUT CON OPCIONES INTERNAS (DATALIST) */}
                <div>
                  <label className="text-[11px] font-semibold text-gray-400 block mb-1">Artículo</label>
                  <input 
                    type="text" 
                    list="lista-prendas" // Enlaza con el datalist de abajo
                    value={articulo} 
                    onChange={(e) => handleArticuloChange(e.target.value)} 
                    placeholder="Escribí o seleccioná..." 
                    className="w-full bg-gray-955 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-violet-500" 
                  />
                  {/* Lista desplegable oculta que se activa al hacer foco */}
                  <datalist id="lista-prendas">
                    {baseProductos.map((p, index) => (
                      <option key={index} value={p.nombre} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-gray-400 block mb-1">Código / ID</label>
                  <input type="text" value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="ID auto o manual" className="w-full bg-gray-955 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-violet-500" />
                </div>
                
                <div>
                  <label className="text-[11px] font-semibold text-gray-400 block mb-1">Precio Físico</label>
                  <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} placeholder="$ 0.00" className="w-full bg-gray-955 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-violet-500" />
                </div>

                <button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2.5 rounded-xl text-sm shadow-md transition-all">
                  ➕ Cargar Item
                </button>
              </form>
            </div>
          </div>

          {/* COLUMNA DERECHA: CARRITO Y FORMAS DE PAGO */}
          <div className="space-y-6">
            <CartDetail />

            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 space-y-5 shadow-xl">
              <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider border-b border-gray-700 pb-2">Método de Pago</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-semibold text-gray-400 block mb-1">💵 Pago en Efectivo</label>
                  <input type="number" value={efectivo} onChange={(e) => setEfectivo(e.target.value)} placeholder="0.00" className="w-full bg-gray-955 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-violet-500" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-gray-400 block mb-1">📱 Pago por Transferencia</label>
                  <input type="number" value={transferencia} onChange={(e) => setTransferencia(e.target.value)} placeholder="0.00" className="w-full bg-gray-955 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-violet-500" />
                </div>
              </div>

              {montoTransferencia > 0 && (
                <div className="bg-violet-950/20 border border-violet-900/40 p-4 rounded-xl space-y-3">
                  <label className="text-[11px] font-bold text-violet-400 block">🏦 ¿A qué cuenta transfirieron?</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['patricia', 'personal', 'tarjeta_local', 'otra'].map((item) => (
                      <button
                        key={item} type="button" onClick={() => setDestinoTransferencia(item)}
                        className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                          destinoTransferencia === item ? 'bg-violet-600 border-violet-500 text-white' : 'bg-gray-955 border-gray-700 text-gray-400'
                        }`}
                      >
                        {item === 'patricia' ? '👩‍🦰 Cuenta Patricia' : item === 'personal' ? '🙋‍♀️ Mi Cuenta' : item === 'tarjeta_local' ? '💳 MP Local' : '❓ Otra'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-gray-700 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Total a registrar:</span>
                  <span className="text-xl font-black text-white">${totalRegistrar}</span>
                </div>
                <button type="button" className="w-full bg-violet-600 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-lg disabled:opacity-50" disabled={montoTransferencia > 0 && !destinoTransferencia}>
                  {montoTransferencia > 0 && !destinoTransferencia ? '⚠️ Seleccioná cuenta de destino' : 'Finalizar Registro de Caja'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </SaleProvider>
  );
}