import {
  Stock,
  Portfolio,
  PortfolioAsset,
  QuantData,
  NewsItem,
  MarketData,
  FinancialMetrics,
} from '@types';

// Mock portfolio data
export const mockPortfolio: Portfolio = {
  totalValue: 142580.50,
  totalGain: 18420.30,
  totalGainPercent: 14.84,
  assets: [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      quantity: 150,
      avgPrice: 165.50,
      currentPrice: 185.20,
      value: 27780,
      gain: 2955,
      gainPercent: 11.91,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      quantity: 80,
      avgPrice: 210.00,
      currentPrice: 242.50,
      value: 19400,
      gain: 2600,
      gainPercent: 15.48,
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corp.',
      quantity: 100,
      avgPrice: 420.00,
      currentPrice: 495.80,
      value: 49580,
      gain: 7580,
      gainPercent: 18.05,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      quantity: 120,
      avgPrice: 325.00,
      currentPrice: 380.50,
      value: 45660,
      gain: 6660,
      gainPercent: 17.08,
    },
  ],
};

// Mock market data
export const mockMarketData: MarketData = {
  indices: [
    { name: 'S&P 500', value: 4783.35, change: 45.20, changePercent: 0.95 },
    { name: 'NASDAQ', value: 15043.97, change: 123.45, changePercent: 0.83 },
    { name: 'DOW', value: 37440.34, change: -28.50, changePercent: -0.08 },
    { name: 'VIX', value: 13.24, change: -0.85, changePercent: -6.04 },
  ],
  trending: [
    {
      symbol: 'NVDA',
      name: 'NVIDIA',
      price: 495.80,
      change: 12.40,
      changePercent: 2.56,
      volume: 42500000,
      marketCap: 1220000000000,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla',
      price: 242.50,
      change: 8.30,
      changePercent: 3.54,
      volume: 95000000,
      marketCap: 770000000000,
    },
  ],
  topGainers: [
    {
      symbol: 'AMD',
      name: 'AMD',
      price: 156.30,
      change: 18.50,
      changePercent: 13.42,
      volume: 78000000,
      marketCap: 252000000000,
    },
  ],
  topLosers: [
    {
      symbol: 'NFLX',
      name: 'Netflix',
      price: 448.20,
      change: -22.80,
      changePercent: -4.84,
      volume: 12000000,
      marketCap: 198000000000,
    },
  ],
};

// Mock quant data
export const mockQuantData: QuantData = {
  symbol: 'AAPL',
  rsi: 58.4,
  macd: { value: 2.45, signal: 1.85, histogram: 0.60 },
  sma: [
    { period: 20, value: 182.30 },
    { period: 50, value: 178.90 },
    { period: 200, value: 172.50 },
  ],
  ema: [
    { period: 12, value: 184.20 },
    { period: 26, value: 180.50 },
  ],
  bollingerBands: { upper: 190.50, middle: 185.20, lower: 179.90 },
  atr: 3.45,
  volume: 52000000,
  signals: [
    { name: 'RSI', value: 58.4, signal: 'buy', strength: 65 },
    { name: 'MACD', value: 2.45, signal: 'buy', strength: 72 },
    { name: 'Moving Average', value: 182.30, signal: 'buy', strength: 58 },
    { name: 'Bollinger Bands', value: 185.20, signal: 'neutral', strength: 50 },
  ],
};

// Mock news data
export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'Fed Signals Potential Rate Cuts in 2024',
    summary: 'Federal Reserve Chair indicates possibility of interest rate reductions as inflation shows signs of cooling.',
    source: 'Bloomberg',
    url: 'https://example.com',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    sentiment: 'positive',
    relevance: 95,
    category: 'macro',
  },
  {
    id: '2',
    title: 'AI Chip Demand Surges, Benefiting Tech Giants',
    summary: 'Major technology companies report unprecedented demand for AI processing capabilities.',
    source: 'Reuters',
    url: 'https://example.com',
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    sentiment: 'positive',
    relevance: 88,
    category: 'markets',
  },
  {
    id: '3',
    title: 'Global Markets Rally on Economic Data',
    summary: 'Positive manufacturing and employment data drive global equity markets higher.',
    source: 'Financial Times',
    url: 'https://example.com',
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    sentiment: 'positive',
    relevance: 82,
    category: 'markets',
  },
  {
    id: '4',
    title: 'Oil Prices Stabilize Amid Middle East Tensions',
    summary: 'Crude futures find support as geopolitical concerns offset demand worries.',
    source: 'CNBC',
    url: 'https://example.com',
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    sentiment: 'neutral',
    relevance: 75,
    category: 'macro',
  },
];

// Mock financial metrics
export const mockFinancialMetrics: FinancialMetrics = {
  symbol: 'AAPL',
  pe: 28.5,
  eps: 6.50,
  marketCap: 2850000000000,
  dividendYield: 0.52,
  debtToEquity: 1.73,
  roe: 147.25,
  roa: 27.88,
  currentRatio: 0.98,
  quickRatio: 0.83,
  grossMargin: 44.13,
  operatingMargin: 30.74,
  netMargin: 25.31,
};
