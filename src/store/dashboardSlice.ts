import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order, OrderStatus } from '../types';

interface DashboardState {
  totalSalesUSD: number;
  totalSalesETH: number;
  activeArtisans: number;
  mintedCertificates: number;
  pendingOrders: number;
  pendingETH: number;
  monthlyGrowth: number;
  revenueUSD: number;
  revenueETH: number;
  orders: Order[];
}

const defaultState: DashboardState = {
  totalSalesUSD: 248650,
  totalSalesETH: 68.4,
  activeArtisans: 142,
  mintedCertificates: 1894,
  pendingOrders: 47,
  pendingETH: 12.8,
  monthlyGrowth: 18.2,
  revenueUSD: 4880,
  revenueETH: 0.23,
  orders: [
    {
      id: '#ZH-2084',
      productName: 'Hand-woven Levantine Silk Carpet',
      artisan: 'Al-Droubi Workshop',
      amountUSD: 436,
      amountETH: 0.13,
      status: 'Completed',
      txHash: '0x7b2f...5fa',
      date: '2027-01-01',
    },
    {
      id: '#ZH-2083',
      productName: 'Damascene Stained-Glass Lantern',
      artisan: 'Fatima H.',
      amountUSD: 490,
      amountETH: 0.15,
      status: 'In Escrow',
      txHash: 'Sol...8e4',
      date: '2027-01-01',
    },
    {
      id: '#ZH-2082',
      productName: 'Palmyra Ruins Cyanotype',
      artisan: 'Damascus Guild',
      amountUSD: 490,
      amountETH: 0.15,
      status: 'Pending Verification',
      txHash: 'Sol...8e4',
      date: '2027-01-01',
    },
  ],
};

const loadDashboard = (): DashboardState => {
  try {
    const saved = localStorage.getItem('zenobia_dashboard_v2');
    return saved ? JSON.parse(saved) : defaultState;
  } catch {
    return defaultState;
  }
};

const initialState: DashboardState = loadDashboard();

const persist = (state: DashboardState) => {
  localStorage.setItem('zenobia_dashboard_v2', JSON.stringify(state));
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
      state.totalSalesUSD += action.payload.amountUSD;
      state.totalSalesETH += action.payload.amountETH;
      state.pendingOrders += 1;
      state.pendingETH += action.payload.amountETH;
      state.mintedCertificates += 1;
      persist(state);
    },
    updateOrderStatus: (
      state,
      action: PayloadAction<{ id: string; status: OrderStatus }>
    ) => {
      const order = state.orders.find((o) => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
      }
      persist(state);
    },
    resetDashboard: () => {
      localStorage.removeItem('zenobia_dashboard_v2');
      return defaultState;
    },
  },
});

export const { addOrder, updateOrderStatus, resetDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;