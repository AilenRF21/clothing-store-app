const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export interface CreateSaleItem {
  productId: string;
  finalPrice: number;
}

export interface CreateSalePayload {
  items: CreateSaleItem[];
  cashAmount: number;
  transferAmount: number;
  destinationAccount?: 'AYLEN' | 'PATRICIA' | 'JAVIER' | 'MILAGROS';
  sellerName?: string;
  comment?: string;
}

export const salesService = {
  async createSale(data: CreateSalePayload, token?: string) {
    const response = await fetch(`${API_URL}/sales`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || 'Error al procesar la venta');
    }

    return response.json();
  },

  async getTodaySummary(token?: string) {
    const response = await fetch(`${API_URL}/sales/today`, {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) throw new Error('Error al obtener el cierre de caja');
    return response.json();
  },

  async getAccountStatus(token?: string) {
    const response = await fetch(`${API_URL}/sales/accounts/status`, {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) throw new Error('Error al obtener el estado de cuentas');
    return response.json();
  }
};
