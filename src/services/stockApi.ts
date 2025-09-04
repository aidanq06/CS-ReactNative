import axios from 'axios';
import { Stock, SearchResult, NewsArticle } from '../types';

// API configuration
// Using multiple providers for redundancy and better data
const ALPHA_VANTAGE_KEY = process.env.EXPO_PUBLIC_ALPHA_VANTAGE_KEY || 'demo';
const FINNHUB_KEY = process.env.EXPO_PUBLIC_FINNHUB_KEY || 'demo';
const POLYGON_KEY = process.env.EXPO_PUBLIC_POLYGON_KEY || 'demo';
const NEWS_API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY || 'demo';

// API endpoints
const ALPHA_VANTAGE_BASE = 'https://www.alphavantage.co/query';
const FINNHUB_BASE = 'https://finnhub.io/api/v1';
const POLYGON_BASE = 'https://api.polygon.io';
const NEWS_API_BASE = 'https://newsapi.org/v2';

// Cache configuration
const CACHE_DURATION = 60000; // 1 minute for real-time data
const cache = new Map<string, { data: any; timestamp: number }>();

// Helper function to check cache
const getCachedData = (key: string) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

// Helper function to set cache
const setCachedData = (key: string, data: any) => {
  cache.set(key, { data, timestamp: Date.now() });
};

export const stockApi = {
  // Search for stocks
  async searchStocks(query: string): Promise<SearchResult[]> {
    const cacheKey = `search_${query}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    try {
      // Using Alpha Vantage for search
      const response = await axios.get(ALPHA_VANTAGE_BASE, {
        params: {
          function: 'SYMBOL_SEARCH',
          keywords: query,
          apikey: ALPHA_VANTAGE_KEY,
        },
      });

      const results: SearchResult[] = response.data.bestMatches?.map((match: any) => ({
        symbol: match['1. symbol'],
        name: match['2. name'],
        type: match['3. type'].toLowerCase(),
        exchange: match['4. region'],
        currency: match['8. currency'],
      })) || [];

      setCachedData(cacheKey, results);
      return results;
    } catch (error) {
      console.error('Error searching stocks:', error);
      // Fallback to mock data for demo
      return getMockSearchResults(query);
    }
  },

  // Get real-time quote
  async getQuote(symbol: string): Promise<Stock | null> {
    const cacheKey = `quote_${symbol}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    try {
      // Using Finnhub for real-time quotes
      const response = await axios.get(`${FINNHUB_BASE}/quote`, {
        params: {
          symbol: symbol,
          token: FINNHUB_KEY,
        },
      });

      const profileResponse = await axios.get(`${FINNHUB_BASE}/stock/profile2`, {
        params: {
          symbol: symbol,
          token: FINNHUB_KEY,
        },
      });

      const quote = response.data;
      const profile = profileResponse.data;

      const stock: Stock = {
        symbol: symbol,
        name: profile.name || symbol,
        currentPrice: quote.c,
        previousClose: quote.pc,
        change: quote.d,
        changePercent: quote.dp,
        volume: quote.v,
        marketCap: profile.marketCapitalization,
        dayHigh: quote.h,
        dayLow: quote.l,
        yearHigh: quote.h, // Would need separate API call for 52-week
        yearLow: quote.l,  // Would need separate API call for 52-week
        lastUpdated: new Date(quote.t * 1000),
      };

      setCachedData(cacheKey, stock);
      return stock;
    } catch (error) {
      console.error('Error fetching quote:', error);
      // Fallback to mock data for demo
      return getMockStock(symbol);
    }
  },

  // Get historical data for charts
  async getHistoricalData(symbol: string, interval: '1D' | '1W' | '1M' | '3M' | '1Y') {
    const cacheKey = `historical_${symbol}_${interval}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    try {
      // Calculate date range based on interval
      const endDate = new Date();
      const startDate = new Date();
      
      switch (interval) {
        case '1D':
          startDate.setDate(startDate.getDate() - 1);
          break;
        case '1W':
          startDate.setDate(startDate.getDate() - 7);
          break;
        case '1M':
          startDate.setMonth(startDate.getMonth() - 1);
          break;
        case '3M':
          startDate.setMonth(startDate.getMonth() - 3);
          break;
        case '1Y':
          startDate.setFullYear(startDate.getFullYear() - 1);
          break;
      }

      // Using Polygon for historical data
      const response = await axios.get(
        `${POLYGON_BASE}/v2/aggs/ticker/${symbol}/range/1/day/${startDate.toISOString().split('T')[0]}/${endDate.toISOString().split('T')[0]}`,
        {
          params: {
            adjusted: true,
            sort: 'asc',
            apiKey: POLYGON_KEY,
          },
        }
      );

      const data = response.data.results?.map((item: any) => ({
        x: new Date(item.t),
        y: item.c, // closing price
        high: item.h,
        low: item.l,
        open: item.o,
        volume: item.v,
      })) || [];

      setCachedData(cacheKey, data);
      return data;
    } catch (error) {
      console.error('Error fetching historical data:', error);
      // Fallback to mock data for demo
      return getMockHistoricalData(symbol, interval);
    }
  },

  // Get news for a stock
  async getNews(symbol: string, limit: number = 10): Promise<NewsArticle[]> {
    const cacheKey = `news_${symbol}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    try {
      // Using News API for news articles
      const response = await axios.get(`${NEWS_API_BASE}/everything`, {
        params: {
          q: symbol,
          sortBy: 'publishedAt',
          pageSize: limit,
          apiKey: NEWS_API_KEY,
        },
      });

      const articles: NewsArticle[] = response.data.articles?.map((article: any) => ({
        id: article.url,
        title: article.title,
        description: article.description,
        source: article.source.name,
        url: article.url,
        imageUrl: article.urlToImage,
        publishedAt: new Date(article.publishedAt),
        relatedStocks: [symbol],
      })) || [];

      setCachedData(cacheKey, articles);
      return articles;
    } catch (error) {
      console.error('Error fetching news:', error);
      // Fallback to mock data for demo
      return getMockNews(symbol);
    }
  },

  // Get top movers
  async getTopMovers() {
    const cacheKey = 'top_movers';
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    try {
      // This would typically use a market data API
      // For now, returning mock data
      const movers = getMockTopMovers();
      setCachedData(cacheKey, movers);
      return movers;
    } catch (error) {
      console.error('Error fetching top movers:', error);
      return getMockTopMovers();
    }
  },

  // Get trending stocks
  async getTrendingStocks() {
    const cacheKey = 'trending';
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    try {
      // This would typically use social sentiment API
      // For now, returning mock data
      const trending = getMockTrendingStocks();
      setCachedData(cacheKey, trending);
      return trending;
    } catch (error) {
      console.error('Error fetching trending stocks:', error);
      return getMockTrendingStocks();
    }
  },
};

// Mock data functions for development/demo
function getMockSearchResults(query: string): SearchResult[] {
  const mockResults = [
    { symbol: 'AAPL', name: 'Apple Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', type: 'stock', exchange: 'NASDAQ', currency: 'USD' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD' },
    { symbol: 'TSLA', name: 'Tesla Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD' },
  ];
  
  return mockResults.filter(stock => 
    stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
    stock.name.toLowerCase().includes(query.toLowerCase())
  );
}

function getMockStock(symbol: string): Stock {
  const basePrice = Math.random() * 500 + 50;
  const change = (Math.random() - 0.5) * 10;
  
  return {
    symbol: symbol,
    name: `${symbol} Inc.`,
    currentPrice: basePrice,
    previousClose: basePrice - change,
    change: change,
    changePercent: (change / (basePrice - change)) * 100,
    volume: Math.floor(Math.random() * 100000000),
    marketCap: Math.floor(Math.random() * 1000000000000),
    dayHigh: basePrice + Math.random() * 5,
    dayLow: basePrice - Math.random() * 5,
    yearHigh: basePrice + Math.random() * 50,
    yearLow: basePrice - Math.random() * 50,
    peRatio: Math.random() * 30 + 10,
    dividendYield: Math.random() * 3,
    beta: Math.random() * 2,
    lastUpdated: new Date(),
  };
}

function getMockHistoricalData(symbol: string, interval: string) {
  const dataPoints = interval === '1D' ? 24 : interval === '1W' ? 7 : 30;
  const data = [];
  const basePrice = 100 + Math.random() * 200;
  let currentPrice = basePrice;
  
  for (let i = 0; i < dataPoints; i++) {
    currentPrice += (Math.random() - 0.5) * 10;
    data.push({
      x: new Date(Date.now() - (dataPoints - i) * 86400000),
      y: currentPrice,
      high: currentPrice + Math.random() * 5,
      low: currentPrice - Math.random() * 5,
      open: currentPrice + (Math.random() - 0.5) * 3,
      volume: Math.floor(Math.random() * 10000000),
    });
  }
  
  return data;
}

function getMockNews(symbol: string): NewsArticle[] {
  return [
    {
      id: '1',
      title: `${symbol} Reports Strong Q4 Earnings, Beats Expectations`,
      description: 'Company shows impressive growth in key markets...',
      source: 'Financial Times',
      url: 'https://example.com/news/1',
      publishedAt: new Date(),
      relatedStocks: [symbol],
      sentiment: 'positive',
      sentimentScore: 0.8,
    },
    {
      id: '2',
      title: `Analysts Upgrade ${symbol} Price Target`,
      description: 'Multiple analysts raise price targets following recent developments...',
      source: 'Bloomberg',
      url: 'https://example.com/news/2',
      publishedAt: new Date(Date.now() - 3600000),
      relatedStocks: [symbol],
      sentiment: 'positive',
      sentimentScore: 0.7,
    },
    {
      id: '3',
      title: `${symbol} Announces New Product Launch`,
      description: 'Company unveils innovative solution for enterprise customers...',
      source: 'Reuters',
      url: 'https://example.com/news/3',
      publishedAt: new Date(Date.now() - 7200000),
      relatedStocks: [symbol],
      sentiment: 'neutral',
      sentimentScore: 0.5,
    },
  ];
}

function getMockTopMovers() {
  const symbols = ['NVDA', 'AMD', 'META', 'NFLX', 'COIN'];
  return {
    gainers: symbols.slice(0, 3).map(symbol => ({
      ...getMockStock(symbol),
      changePercent: Math.random() * 10 + 2,
    })),
    losers: symbols.slice(3).map(symbol => ({
      ...getMockStock(symbol),
      changePercent: -(Math.random() * 10 + 2),
    })),
  };
}

function getMockTrendingStocks() {
  return ['AAPL', 'TSLA', 'NVDA', 'GME', 'AMC'].map(symbol => getMockStock(symbol));
}

export default stockApi;
