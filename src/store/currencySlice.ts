import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CurrencyCode = 'USD' | 'SYP' | 'TRY' | 'AED';

export interface CurrencyInfo {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rateFromUSD: number; // كم يساوي الدولار الواحد من هذه العملة
}

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: 'USD', label: 'USD', symbol: '$', rateFromUSD: 1 },
  SYP: { code: 'SYP', label: 'SYP', symbol: 'ل.س', rateFromUSD: 13000 },
  TRY: { code: 'TRY', label: 'TRY', symbol: '₺', rateFromUSD: 34.5 },
  AED: { code: 'AED', label: 'AED', symbol: 'د.إ', rateFromUSD: 3.67 },
};

interface CurrencyState {
  current: CurrencyCode;
}

const saved = (localStorage.getItem('zenobia_currency') as CurrencyCode) || 'USD';

const initialState: CurrencyState = {
  current: saved in CURRENCIES ? saved : 'USD',
};

const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<CurrencyCode>) => {
      state.current = action.payload;
      localStorage.setItem('zenobia_currency', action.payload);
    },
  },
});

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;