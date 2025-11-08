// Financial data types
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
}

export interface PortfolioAsset {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  value: number;
  gain: number;
  gainPercent: number;
}

export interface Portfolio {
  totalValue: number;
  totalGain: number;
  totalGainPercent: number;
  assets: PortfolioAsset[];
}

export interface TechnicalIndicator {
  name: string;
  value: number;
  signal: 'buy' | 'sell' | 'neutral';
  strength: number; // 0-100
}

export interface QuantData {
  symbol: string;
  rsi: number;
  macd: { value: number; signal: number; histogram: number };
  sma: { period: number; value: number }[];
  ema: { period: number; value: number }[];
  bollingerBands: { upper: number; middle: number; lower: number };
  atr: number;
  volume: number;
  signals: TechnicalIndicator[];
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  relevance: number;
  category: 'macro' | 'markets' | 'crypto' | 'policy' | 'earnings';
}

export interface MarketData {
  indices: {
    name: string;
    value: number;
    change: number;
    changePercent: number;
  }[];
  trending: Stock[];
  topGainers: Stock[];
  topLosers: Stock[];
}

export interface ChartDataPoint {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface FinancialMetrics {
  symbol: string;
  pe: number;
  eps: number;
  marketCap: number;
  dividendYield: number;
  debtToEquity: number;
  roe: number;
  roa: number;
  currentRatio: number;
  quickRatio: number;
  grossMargin: number;
  operatingMargin: number;
  netMargin: number;
}
