export type GameCategory = 'topup' | 'joki' | 'akun' | 'gift-item';

export interface Game {
  id: string;
  name: string;
  category: string; // e.g. "Mobile Legends", "Valorant", "Honor of Kings"
  image: string;
  developer: string;
  popular: boolean;
  fields: {
    placeholderId: string;
    placeholderZone?: string;
    hasZone: boolean;
    helpText: string;
  };
}

export interface ProductPack {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  isPopular?: boolean;
}

export interface PaymentChannel {
  id: string;
  name: string;
  group: 'QRIS' | 'E-Wallet' | 'Virtual Account';
  fee: number;
  logo: string;
  description: string;
}

export interface JokiRank {
  id: string;
  name: string;
  stars?: number;
  image: string;
}

export interface JokiExtraService {
  id: string;
  name: string;
  pricePercentage: number;
  priceFlat: number;
  description: string;
}

export interface AccountItem {
  id: string;
  title: string;
  gameName: string;
  price: number;
  originalPrice?: number;
  rank: string;
  skinCount: number;
  heroCount: number;
  server: string;
  sellerName: string;
  badge: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface Transaction {
  id: string;
  invoiceNo: string;
  gameName: string;
  productName: string;
  targetId: string;
  targetZone?: string;
  amount: number;
  paymentMethod: string;
  date: string;
  status: 'Menunggu Pembayaran' | 'Sedang Diproses' | 'Selesai' | 'Gagal';
  steps: {
    title: string;
    description: string;
    time?: string;
    status: 'completed' | 'current' | 'pending';
  }[];
}
