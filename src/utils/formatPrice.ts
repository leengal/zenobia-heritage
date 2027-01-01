import { CURRENCIES, CurrencyCode } from '../store/currencySlice';

export function convertFromUSD(amountUSD: number, currency: CurrencyCode): number {
  const rate = CURRENCIES[currency].rateFromUSD;
  return amountUSD * rate;
}

export function formatPrice(amountUSD: number, currency: CurrencyCode): string {
  const converted = convertFromUSD(amountUSD, currency);
  const info = CURRENCIES[currency];

  if (currency === 'SYP') {
    return `${Math.round(converted).toLocaleString('en-US')} ${info.symbol}`;
  }
  if (currency === 'USD') {
    return `$${converted.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  }
  if (currency === 'TRY') {
    return `${converted.toLocaleString('en-US', { maximumFractionDigits: 0 })} ${info.symbol}`;
  }
  return `${converted.toLocaleString('en-US', { maximumFractionDigits: 0 })} ${info.symbol}`;
}