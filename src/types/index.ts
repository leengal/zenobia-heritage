export interface Product {
  id: string;
  name: string;
  category: string;
  artisan: string;
  priceUSD: number;
  priceETH: number;
  image: string;
  rating: number;
  reviewsCount: number;
  description: string;
  onChainCertified: boolean;
  stock?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'Completed' | 'In Escrow' | 'Pending Verification';

export interface Order {
  id: string;
  productName: string;
  artisan: string;
  amountUSD: number;
  amountETH: number;
  status: OrderStatus;
  txHash: string;
  date: string;
}

export interface User {
  name: string;
  email: string;
  walletConnected?: boolean;
  walletAddress?: string;
}