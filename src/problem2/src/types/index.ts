export interface Token {
  symbol: string;
  name: string;
  price: number;
  icon: string;
  balance: string;
}

export interface TokenPrice {
  currency: string;
  date: string;
  price: number;
}

export interface SwapState {
  fromToken: Token | null;
  toToken: Token | null;
  fromAmount: string;
  toAmount: string;
  isLoading: boolean;
  error: string | null;
  exchangeRate: number | null;
}

