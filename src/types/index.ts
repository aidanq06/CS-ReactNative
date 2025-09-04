// Core TypeScript types for ChartSense

export interface User {
  id: string;
  email: string;
  username: string;
  fullName?: string;
  avatarUrl?: string;
  isPremium: boolean;
  notificationSettings: NotificationSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface Stock {
  symbol: string;
  name: string;
  currentPrice: number;
  previousClose: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  dayHigh: number;
  dayLow: number;
  yearHigh: number;
  yearLow: number;
  peRatio?: number;
  dividendYield?: number;
  beta?: number;
  lastUpdated: Date;
}

export interface SentimentData {
  id: string;
  stockSymbol: string;
  overallSentiment: 'bullish' | 'neutral' | 'bearish';
  sentimentScore: number; // -1 to 1
  confidence: number; // 0 to 1
  newsCount: number;
  socialMediaCount: number;
  analysisDate: Date;
  sources: SentimentSource[];
  aiInsights?: string;
}

export interface SentimentSource {
  id: string;
  type: 'news' | 'social' | 'analyst';
  title: string;
  source: string;
  url?: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  score: number;
  publishedAt: Date;
  summary?: string;
}

export interface WatchlistItem {
  id: string;
  userId: string;
  stock: Stock;
  addedAt: Date;
  priceAlert?: PriceAlert;
  sentimentAlert?: SentimentAlert;
  notes?: string;
}

export interface PriceAlert {
  id: string;
  type: 'above' | 'below' | 'percent_change';
  value: number;
  isActive: boolean;
  triggeredAt?: Date;
}

export interface SentimentAlert {
  id: string;
  threshold: 'significant_change' | 'bullish' | 'bearish';
  isActive: boolean;
  triggeredAt?: Date;
}

export interface NotificationSettings {
  pushEnabled: boolean;
  emailEnabled: boolean;
  priceAlerts: boolean;
  sentimentAlerts: boolean;
  newsAlerts: boolean;
  dailyDigest: boolean;
  weeklyReport: boolean;
}

export interface ChartDataPoint {
  x: number | Date;
  y: number;
  label?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  source: string;
  url: string;
  imageUrl?: string;
  publishedAt: Date;
  relatedStocks: string[];
  sentiment?: 'positive' | 'neutral' | 'negative';
  sentimentScore?: number;
}

export interface SearchResult {
  symbol: string;
  name: string;
  type: 'stock' | 'etf' | 'crypto';
  exchange: string;
  currency: string;
}

export interface PortfolioPosition {
  id: string;
  userId: string;
  stock: Stock;
  quantity: number;
  averageCost: number;
  currentValue: number;
  totalReturn: number;
  totalReturnPercent: number;
  dayChange: number;
  dayChangePercent: number;
}
