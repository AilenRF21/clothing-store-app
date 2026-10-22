'use client';

import React from 'react';

export interface SaleReceiptData {
  ticketNumber: string;
  changeCode: string;
  changeExpiresAt: string;
  createdAt: string;
  total: number;
  paymentMethod: string;
  accountAlias?: string;
  items: Array<{
    title: string;
    code: string;
    finalPrice: number;
  }>;
}

interface TicketPrintProps {
  sale: SaleReceiptData | null;
}

export default function TicketPrint({ sale }: TicketPrintProps) {
  if (!sale) return null;

  return (
    <div
      id="ticket-print-section"
      className="hidden print:block text-black font-mono text-[11px] leading-tight w-[58mm] mx-auto p-1 bg-white"
    >
      <div className="text-center font-bold text-xs uppercase mb-1">
        VINTAGE PATRICIA
      </div>
      <div className="text-center text-[10px] mb-2">
        Punto de Venta • Mostrador
      </div>

      <div className="border-b border-dashed border-black my-1" />

      <div>
        Ticket N°: <strong>{sale.ticketNumber}</strong>
      </div>
      <div>
        Fecha: {new Date(sale.createdAt).toLocaleDateString()}{' '}
        {new Date(sale.createdAt).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </div>
      <div>Pago: {sale.paymentMethod}</div>
      {sale.accountAlias && <div>Alias: {sale.accountAlias}</div>}

      <div className="border-b border-dashed border-black my-1" />

      <div className="space-y-1">
        {sale.items.map((item, index) => (
          <div key={index} className="flex justify-between items-start">
            <div className="flex-1 pr-1">
              <div>{item.title}</div>
              <div className="text-[9px] text-gray-700">({item.code})</div>
            </div>
            <div className="font-bold">${item.finalPrice.toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="border-b border-dashed border-black my-1" />

      <div className="flex justify-between text-xs font-black my-1">
        <span>TOTAL:</span>
        <span>${sale.total.toLocaleString()}</span>
      </div>

      <div className="border-b border-dashed border-black my-1" />

      <div className="text-center my-2 p-1 border border-black rounded">
        <div className="font-bold text-[10px] tracking-wider uppercase">
          Cupón de Cambio
        </div>
        <div className="text-sm font-black tracking-widest my-0.5">
          {sale.changeCode}
        </div>
        <div className="text-[9px]">
          Válido hasta: {new Date(sale.changeExpiresAt).toLocaleDateString()}
        </div>
      </div>

      <div className="text-center text-[9px] mt-2">
        Conserve este ticket para cualquier cambio. <br />
        ¡Muchas gracias por su compra!
      </div>
    </div>
  );
}