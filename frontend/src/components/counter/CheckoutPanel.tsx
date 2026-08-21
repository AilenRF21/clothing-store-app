'use client';

import React, { useState, useEffect } from 'react';
import { useSale } from '../context/SaleContext';
import { salesService } from '../services/salesService';

const ACCOUNTS = ['PATRICIA', 'AYLEN', 'JAVIER', 'MILAGROS'] as const;
type FamilyAccount = typeof ACCOUNTS[number];

export default function CheckoutPanel() {
  const { total, cart, clearCart } = useSale();
  const [cash, setCash] = useState<number>(0);
  const [transfer, setTransfer] = useState<number>(0);
  const [targetAccount, setTargetAccount] = useState<FamilyAccount>('PATRICIA');
  const [comment, setComment] = useState('');
  const [sellerName, setSellerName] = useState('Mostrador');
  const [isLoading, setIsLoading] = useState(false);
  const [accountStatus, setAccountStatus] = useState<any>(null);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : '';
    if (token) {
      salesService.getAccountStatus(token)
        .then((res) => setAccountStatus(res.accounts))
        .catch(() => {});
    }
  }, []);

  const handleAutoFillTransfer = () => {
    const remainder = total - cash;
    setTransfer(remainder > 0 ? remainder : 0);
  };

  const handleAutoFillCash = () => {
    const remainder = total - transfer;
    setCash(remainder > 0 ? remainder : 0);
  };

  const handleRegisterSale = async () => {
    if (cart.length === 0) return alert('El carrito está vacío');
    if (Math.abs((cash + transfer) - total) > 0.01) {
      return alert(`El pago total ($${cash + transfer}) no coincide con el total de la venta ($${total}).`);
    }
    if (transfer > 0 && !targetAccount) {
      return alert('Seleccioná la cuenta de destino para la transferencia.');
    }

    setIsLoading(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : '';
      const payload = {
        items: cart.map((item) => ({
          productId: item.id,
          finalPrice: item.finalPrice,
        })),
        cashAmount: Number(cash),
        transferAmount: Number(transfer),
        destinationAccount: transfer > 0 ? targetAccount : undefined,
        sellerName,
        comment: comment.trim() || undefined,
      };

      const result = await salesService.createSale(payload, token);
      alert(`¡Venta registrada exitosamente! Ticket: ${result.ticketCode || 'OK'}`);

      clearCart();
      setCash(0);
      setTransfer(0);
      setComment('');
    } catch (err: any) {
      alert(`Error al registrar venta: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const selectedAccInfo = accountStatus ? accountStatus[targetAccount] : null;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 space-y-4 shadow-xl">
      <div className="flex justify-between items-center border-b border-gray-800 pb-3">
        <h3 className="text-sm font-bold tracking-wide uppercase text-gray-300">Cobro en Mostrador</h3>
        <span className="text-xl font-extrabold text-emerald-400 font-mono">${total.toLocaleString()}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs text-gray-400 font-medium">Efectivo</label>
            <button onClick={handleAutoFillCash} className="text-[10px] text-violet-400 hover:underline">Auto</button>
          </div>
          <input
            type="number"
            min="0"
            className="w-full bg-gray-950 border border-gray-700 rounded-xl p-2 text-white font-mono text-sm focus:border-violet-500 focus:outline-none"
            value={cash || ''}
            placeholder="$0"
            onChange={(e) => setCash(Number(e.target.value))}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs text-gray-400 font-medium">Transferencia</label>
            <button onClick={handleAutoFillTransfer} className="text-[10px] text-violet-400 hover:underline">Auto</button>
          </div>
          <input
            type="number"
            min="0"
            className="w-full bg-gray-950 border border-gray-700 rounded-xl p-2 text-white font-mono text-sm focus:border-violet-500 focus:outline-none"
            value={transfer || ''}
            placeholder="$0"
            onChange={(e) => setTransfer(Number(e.target.value))}
          />
        </div>
      </div>

      {transfer > 0 && (
        <div className="space-y-1.5 bg-gray-950/60 p-3 rounded-xl border border-gray-800">
          <div className="flex justify-between items-center">
            <label className="text-xs text-gray-400">Cuenta de Destino</label>
            {selectedAccInfo && selectedAccInfo.monthlyLimit > 0 && (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                selectedAccInfo.status === 'EXCEEDED' ? 'bg-red-900/60 text-red-300' :
                selectedAccInfo.status === 'DANGER' ? 'bg-orange-900/60 text-orange-300' :
                selectedAccInfo.status === 'WARNING' ? 'bg-yellow-900/60 text-yellow-300' :
                'bg-emerald-900/60 text-emerald-300'
              }`}>
                {selectedAccInfo.percentageUsed}% uso mensual
              </span>
            )}
          </div>
          <select
            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2 text-white text-sm focus:border-violet-500 focus:outline-none"
            value={targetAccount}
            onChange={(e) => setTargetAccount(e.target.value as FamilyAccount)}
          >
            {ACCOUNTS.map((acc) => (
              <option key={acc} value={acc}>{acc}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="text-xs text-gray-400 block mb-1">Vendedor / Responsable</label>
        <input
          type="text"
          className="w-full bg-gray-950 border border-gray-700 rounded-xl p-2 text-white text-xs focus:border-violet-500 focus:outline-none"
          value={sellerName}
          onChange={(e) => setSellerName(e.target.value)}
        />
      </div>

      <div>
        <label className="text-xs text-gray-400 block mb-1">Comentario / Detalle (Opcional)</label>
        <input
          type="text"
          className="w-full bg-gray-950 border border-gray-700 rounded-xl p-2 text-white text-xs focus:border-violet-500 focus:outline-none"
          placeholder="Ej: Descuento por detalle..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <button
        onClick={handleRegisterSale}
        disabled={cart.length === 0 || isLoading}
        className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white font-bold py-3 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-violet-900/30"
      >
        {isLoading ? 'Registrando...' : 'Confirmar Venta'}
      </button>
    </div>
  );
}
