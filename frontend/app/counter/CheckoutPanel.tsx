'use client';

import React, { useState, useEffect } from 'react';
import { useSale } from '@/components/context/SaleContext';
import TicketPrint, { SaleReceiptData } from './TicketPrint';

interface PaymentAccount {
  id: string;
  name: string;
  alias: string;
}

const INITIAL_PAYMENT_ACCOUNTS: PaymentAccount[] = [
  { id: '1', name: 'Mercado Pago', alias: 'vintage.patricia.mp' },
  { id: '2', name: 'Cuenta DNI', alias: 'patricia.franco.dni' },
  { id: '3', name: 'Banco Galicia', alias: 'vintage.ropa.galicia' },
  { id: '4', name: 'Ualá', alias: 'patricia.uala' },
];

export default function CheckoutPanel() {
  const { total, clearCart, cart } = useSale();

  const [paymentAccounts, setPaymentAccounts] = useState<PaymentAccount[]>(INITIAL_PAYMENT_ACCOUNTS);
  const [selectedAccountId, setSelectedAccountId] = useState<string>(INITIAL_PAYMENT_ACCOUNTS[0].id);

  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [newAccountName, setNewAccountName] = useState('');
  const [newAccountAlias, setNewAccountAlias] = useState('');

  const [paymentType, setPaymentType] = useState<'single' | 'split'>('single');
  const [singleMethod, setSingleMethod] = useState<'cash' | 'transfer' | 'card'>('cash');

  const [cashAmount, setCashAmount] = useState<string>('');
  const [transferAmount, setTransferAmount] = useState<string>('');
  const [receiptNumber, setReceiptNumber] = useState('');

  const [lastSaleData, setLastSaleData] = useState<SaleReceiptData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (paymentType === 'single') {
      setCashAmount(total.toString());
      setTransferAmount('0');
    } else {
      const half = Math.floor(total / 2);
      setCashAmount(half.toString());
      setTransferAmount((total - half).toString());
    }
  }, [total, paymentType]);

  const handleCashChange = (value: string) => {
    setCashAmount(value);
    const parsedCash = Number(value) || 0;
    const remaining = Math.max(0, total - parsedCash);
    setTransferAmount(remaining.toString());
  };

  const handleTransferChange = (value: string) => {
    setTransferAmount(value);
    const parsedTransfer = Number(value) || 0;
    const remaining = Math.max(0, total - parsedTransfer);
    setCashAmount(remaining.toString());
  };

  const hasTransfer =
    (paymentType === 'single' && singleMethod === 'transfer') ||
    (paymentType === 'split' && (Number(transferAmount) || 0) > 0);

  const handleCreateAccount = () => {
    if (!newAccountName.trim() || !newAccountAlias.trim()) return;
    const newAccount: PaymentAccount = {
      id: Date.now().toString(),
      name: newAccountName.trim(),
      alias: newAccountAlias.trim().toLowerCase(),
    };
    setPaymentAccounts((prev) => [...prev, newAccount]);
    setSelectedAccountId(newAccount.id);
    setNewAccountName('');
    setNewAccountAlias('');
    setIsCreatingAccount(false);
  };

  const activeAccount = paymentAccounts.find((acc) => acc.id === selectedAccountId);

  const handleConfirmSale = async () => {
    setIsLoading(true);

    const payload = {
      items: cart.map((item) => ({
        title: item.title,
        code: item.codigo,
        finalPrice: item.finalPrice,
      })),
      payment: {
        type: paymentType,
        method: paymentType === 'single' ? singleMethod : 'SPLIT',
        cashAmount: paymentType === 'split' ? Number(cashAmount) : singleMethod === 'cash' ? total : 0,
        transferAmount: paymentType === 'split' ? Number(transferAmount) : singleMethod === 'transfer' ? total : 0,
        accountAlias: hasTransfer ? activeAccount?.alias : null,
        receiptNumber: receiptNumber.trim() || null,
      },
      total,
    };

    try {
      const response = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        setLastSaleData(result.data);

        setTimeout(() => {
          window.print();
          clearCart();
          setReceiptNumber('');
          setPaymentType('single');
          setSingleMethod('cash');
        }, 300);
      } else {
        alert(result.message || 'Error al procesar la venta');
      }
    } catch (error) {
      console.error('Connection error:', error);
      alert('No se pudo conectar con el servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-xl space-y-5">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Método y Registro de Cobro
        </h3>
        <span className="text-sm font-black text-violet-400">
          Total: ${total.toLocaleString()}
        </span>
      </div>

      {/* Selector: Single vs Split */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-gray-950 rounded-xl border border-gray-800">
        <button
          type="button"
          onClick={() => setPaymentType('single')}
          className={`py-2 text-xs font-bold rounded-lg transition ${
            paymentType === 'single'
              ? 'bg-violet-600 text-white shadow'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Pago Único
        </button>
        <button
          type="button"
          onClick={() => setPaymentType('split')}
          className={`py-2 text-xs font-bold rounded-lg transition ${
            paymentType === 'split'
              ? 'bg-violet-600 text-white shadow'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Pago Dividido (Efvo + Transf)
        </button>
      </div>

      {/* Formulario de Pago */}
      {paymentType === 'single' ? (
        <div className="grid grid-cols-3 gap-2">
          {[
            { key: 'cash', label: 'Efectivo' },
            { key: 'transfer', label: 'Transferencia' },
            { key: 'card', label: 'Tarjeta' },
          ].map((method) => (
            <button
              key={method.key}
              type="button"
              onClick={() => setSingleMethod(method.key as 'cash' | 'transfer' | 'card')}
              className={`py-2.5 text-xs font-bold rounded-xl border transition ${
                singleMethod === method.key
                  ? 'bg-violet-600 border-violet-500 text-white shadow'
                  : 'bg-gray-950 border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {method.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3 bg-gray-950 p-3.5 rounded-xl border border-gray-800">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">
                Efectivo ($)
              </label>
              <input
                type="number"
                value={cashAmount}
                onChange={(e) => handleCashChange(e.target.value)}
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-violet-400 uppercase mb-1">
                Transferencia ($)
              </label>
              <input
                type="number"
                value={transferAmount}
                onChange={(e) => handleTransferChange(e.target.value)}
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Manejo de Cuentas / Alias */}
      {hasTransfer && (
        <div className="space-y-3 p-3.5 bg-violet-950/20 border border-violet-900/40 rounded-xl">
          <div className="flex items-center justify-between">
            <label className="block text-[10px] font-bold text-violet-300 uppercase tracking-wider">
              🏦 Cuenta / Alias de Destino
            </label>
            <button
              type="button"
              onClick={() => setIsCreatingAccount(!isCreatingAccount)}
              className="text-[10px] text-violet-400 hover:text-violet-300 underline font-semibold"
            >
              {isCreatingAccount ? 'Cancelar' : '+ Agregar Nuevo Alias'}
            </button>
          </div>

          {!isCreatingAccount ? (
            <div>
              <select
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-violet-500"
              >
                {paymentAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} — (Alias: {acc.alias})
                  </option>
                ))}
              </select>

              {activeAccount && (
                <div className="mt-2 flex items-center justify-between bg-gray-950 px-3 py-1.5 rounded-lg border border-gray-800 text-xs">
                  <span className="text-gray-400">Alias para el cliente:</span>
                  <span className="font-mono font-bold text-violet-400 select-all">
                    {activeAccount.alias}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2 bg-gray-950 p-3 rounded-lg border border-gray-800">
              <input
                type="text"
                placeholder="Nombre de la cuenta (ej: Mercado Pago)"
                value={newAccountName}
                onChange={(e) => setNewAccountName(e.target.value)}
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
              />
              <input
                type="text"
                placeholder="Alias exacto (ej: vintage.ropa.mp)"
                value={newAccountAlias}
                onChange={(e) => setNewAccountAlias(e.target.value)}
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
              />
              <button
                type="button"
                onClick={handleCreateAccount}
                className="w-full py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-[11px] rounded-lg transition"
              >
                Guardar Cuenta
              </button>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
              N° Comprobante / Titular que envía (Opcional)
            </label>
            <input
              type="text"
              value={receiptNumber}
              onChange={(e) => setReceiptNumber(e.target.value)}
              placeholder="Ej: Op. #18293 o Nombre del cliente"
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>
      )}

      {/* Botón Final */}
      <button
        type="button"
        disabled={cart.length === 0 || isLoading}
        onClick={handleConfirmSale}
        className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 disabled:bg-gray-800 disabled:text-gray-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-lg"
      >
        {isLoading ? 'Registrando venta...' : `Confirmar Venta ($${total.toLocaleString()})`}
      </button>

      <TicketPrint sale={lastSaleData} />
    </div>
  );
}