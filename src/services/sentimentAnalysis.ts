import axios from 'axios';
import { SentimentData, NewsArticle } from '../types';

// OpenAI configuration (for GPT-based sentiment)
const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY || '';
const OPENAI_BASE_URL = 'https://api.openai.com/v1';

// Alternative: Hugging Face API for FinBERT
const HUGGINGFACE_API_KEY = process.env.EXPO_PUBLIC_HUGGINGFACE_API_KEY || '';
const HUGGINGFACE_BASE_URL = 'https://api-inference.huggingface.co/models';

// Sentiment thresholds
const SENTIMENT_THRESHOLDS = {
  BULLISH: 0.3,    // Score > 0.3 is bullish
  BEARISH: -0.3,   // Score < -0.3 is bearish
  // Between -0.3 and 0.3 is neutral
};

export const sentimentAnalysis = {
  // Analyze sentiment for a stock based on news and social media
  async analyzeStockSentiment(
    symbol: string,
    newsArticles: NewsArticle[],
    socialPosts?: any[]
  ): Promise<SentimentData> {
    try {
      // Combine all text sources
      const textSources = [
        ...newsArticles.map(article => ({
          text: `${article.title} ${article.description}`,
          source: 'news',
          weight: 1.0,
        })),
        ...(socialPosts?.map(post => ({
          text: post.text,
          source: 'social',
          weight: 0.7, // Social media has slightly lower weight
        })) || []),
      ];

      // Analyze each text source
      const sentimentScores = await Promise.all(
        textSources.map(source => this.analyzeSingleText(source.text, source.weight))
      );

      // Calculate weighted average sentiment
      const totalWeight = sentimentScores.reduce((sum, s) => sum + s.weight, 0);
      const weightedScore = sentimentScores.reduce(
        (sum, s) => sum + s.score * s.weight,
        0
      ) / totalWeight;

      // Calculate confidence based on consistency of sentiments
      const variance = sentimentScores.reduce(
        (sum, s) => sum + Math.pow(s.score - weightedScore, 2) * s.weight,
        0
      ) / totalWeight;
      const confidence = Math.max(0, 1 - Math.sqrt(variance));

      // Determine overall sentiment label
      let sentimentLabel: 'bullish' | 'neutral' | 'bearish';
      if (weightedScore > SENTIMENT_THRESHOLDS.BULLISH) {
        sentimentLabel = 'bullish';
      } else if (weightedScore < SENTIMENT_THRESHOLDS.BEARISH) {
        sentimentLabel = 'bearish';
      } else {
        sentimentLabel = 'neutral';
      }

      // Generate AI insights
      const aiInsights = await this.generateInsights(
        symbol,
        sentimentLabel,
        weightedScore,
        newsArticles
      );

      // Create sentiment sources
      const sources = newsArticles.slice(0, 5).map((article, index) => ({
        id: article.id,
        type: 'news' as const,
        title: article.title,
        source: article.source,
        url: article.url,
        sentiment: sentimentScores[index]?.sentiment || 'neutral',
        score: sentimentScores[index]?.score || 0,
        publishedAt: article.publishedAt,
        summary: article.description,
      }));

      return {
        id: `${symbol}_${Date.now()}`,
        stockSymbol: symbol,
        overallSentiment: sentimentLabel,
        sentimentScore: weightedScore,
        confidence: confidence,
        newsCount: newsArticles.length,
        socialMediaCount: socialPosts?.length || 0,
        analysisDate: new Date(),
        sources: sources,
        aiInsights: aiInsights,
      };
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
      // Return mock sentiment for demo
      return this.getMockSentiment(symbol);
    }
  },

  // Analyze sentiment of a single text
  async analyzeSingleText(text: string, weight: number = 1.0) {
    try {
      // Option 1: Use OpenAI GPT for sentiment analysis
      if (OPENAI_API_KEY) {
        const response = await axios.post(
          `${OPENAI_BASE_URL}/chat/completions`,
          {
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a financial sentiment analyzer. Analyze the sentiment of the given text and return a score between -1 (very bearish) and 1 (very bullish). Also classify as positive, neutral, or negative.',
              },
              {
                role: 'user',
                content: `Analyze the sentiment of this financial text: "${text}". Return JSON with format: {"score": <number between -1 and 1>, "sentiment": "<positive|neutral|negative>"}`,
              },
            ],
            temperature: 0.3,
            max_tokens: 100,
          },
          {
            headers: {
              'Authorization': `Bearer ${OPENAI_API_KEY}`,
              'Content-Type': 'application/json',
            },
          }
        );

        const result = JSON.parse(response.data.choices[0].message.content);
        return {
          score: result.score,
          sentiment: result.sentiment,
          weight: weight,
        };
      }

      // Option 2: Use Hugging Face FinBERT
      if (HUGGINGFACE_API_KEY) {
        const response = await axios.post(
          `${HUGGINGFACE_BASE_URL}/ProsusAI/finbert`,
          {
            inputs: text,
          },
          {
            headers: {
              'Authorization': `Bearer ${HUGGINGFACE_API_KEY}`,
              'Content-Type': 'application/json',
            },
          }
        );

        // FinBERT returns labels: positive, negative, neutral
        const result = response.data[0];
        const sentiment = result[0].label.toLowerCase();
        let score = 0;
        
        if (sentiment === 'positive') {
          score = result[0].score * 1;
        } else if (sentiment === 'negative') {
          score = result[0].score * -1;
        }

        return {
          score: score,
          sentiment: sentiment,
          weight: weight,
        };
      }

      // Fallback: Simple rule-based sentiment
      return this.simpleRuleBasedSentiment(text, weight);
    } catch (error) {
      console.error('Error in single text analysis:', error);
      return this.simpleRuleBasedSentiment(text, weight);
    }
  },

  // Simple rule-based sentiment analysis (fallback)
  simpleRuleBasedSentiment(text: string, weight: number) {
    const positiveWords = [
      'surge', 'gain', 'rise', 'jump', 'rally', 'boost', 'growth', 'profit',
      'beat', 'exceed', 'outperform', 'upgrade', 'buy', 'bullish', 'strong',
      'record', 'high', 'breakthrough', 'innovative', 'expansion',
    ];
    
    const negativeWords = [
      'fall', 'drop', 'decline', 'plunge', 'crash', 'loss', 'weak', 'bear',
      'downgrade', 'sell', 'concern', 'risk', 'threat', 'warning', 'cut',
      'miss', 'below', 'disappointing', 'struggle', 'layoff',
    ];

    const lowerText = text.toLowerCase();
    let score = 0;
    
    positiveWords.forEach(word => {
      if (lowerText.includes(word)) score += 0.1;
    });
    
    negativeWords.forEach(word => {
      if (lowerText.includes(word)) score -= 0.1;
    });

    // Clamp score between -1 and 1
    score = Math.max(-1, Math.min(1, score));

    let sentiment: 'positive' | 'neutral' | 'negative';
    if (score > 0.1) sentiment = 'positive';
    else if (score < -0.1) sentiment = 'negative';
    else sentiment = 'neutral';

    return {
      score: score,
      sentiment: sentiment,
      weight: weight,
    };
  },

  // Generate AI insights about the sentiment
  async generateInsights(
    symbol: string,
    sentiment: string,
    score: number,
    articles: NewsArticle[]
  ): Promise<string> {
    try {
      if (OPENAI_API_KEY) {
        const newsContext = articles
          .slice(0, 3)
          .map(a => a.title)
          .join('. ');

        const response = await axios.post(
          `${OPENAI_BASE_URL}/chat/completions`,
          {
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a financial analyst providing brief, actionable insights about stock sentiment. Keep responses under 100 words.',
              },
              {
                role: 'user',
                content: `Stock ${symbol} has ${sentiment} sentiment (score: ${score.toFixed(2)}). Recent news: ${newsContext}. Provide a brief insight about what this means for investors.`,
              },
            ],
            temperature: 0.7,
            max_tokens: 150,
          },
          {
            headers: {
              'Authorization': `Bearer ${OPENAI_API_KEY}`,
              'Content-Type': 'application/json',
            },
          }
        );

        return response.data.choices[0].message.content;
      }

      // Fallback insights
      return this.generateTemplateInsights(symbol, sentiment, score);
    } catch (error) {
      console.error('Error generating insights:', error);
      return this.generateTemplateInsights(symbol, sentiment, score);
    }
  },

  // Template-based insights (fallback)
  generateTemplateInsights(symbol: string, sentiment: string, score: number): string {
    const templates = {
      bullish: [
        `${symbol} shows strong positive momentum with ${(score * 100).toFixed(0)}% bullish sentiment. Market sentiment suggests potential upward movement.`,
        `Investor sentiment for ${symbol} is notably optimistic. Consider this alongside fundamental analysis for investment decisions.`,
        `Recent news coverage of ${symbol} is overwhelmingly positive, indicating strong market confidence.`,
      ],
      bearish: [
        `${symbol} faces negative sentiment at ${(Math.abs(score) * 100).toFixed(0)}% bearish. Caution advised in the near term.`,
        `Market sentiment for ${symbol} shows concerns. Monitor closely for potential support levels.`,
        `Current sentiment suggests headwinds for ${symbol}. Risk management strategies recommended.`,
      ],
      neutral: [
        `${symbol} sentiment remains balanced. Market awaiting catalysts for directional movement.`,
        `Mixed signals for ${symbol} suggest a wait-and-see approach may be prudent.`,
        `${symbol} shows neutral sentiment, indicating market uncertainty. Watch for breaking news.`,
      ],
    };

    const sentimentTemplates = templates[sentiment as keyof typeof templates] || templates.neutral;
    return sentimentTemplates[Math.floor(Math.random() * sentimentTemplates.length)];
  },

  // Get historical sentiment data
  async getHistoricalSentiment(symbol: string, days: number = 30): Promise<SentimentData[]> {
    // This would typically fetch from your database
    // For now, generating mock historical data
    const historical: SentimentData[] = [];
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const mockSentiment = this.getMockSentiment(symbol);
      mockSentiment.analysisDate = date;
      
      // Add some variation
      mockSentiment.sentimentScore += (Math.random() - 0.5) * 0.4;
      mockSentiment.sentimentScore = Math.max(-1, Math.min(1, mockSentiment.sentimentScore));
      
      if (mockSentiment.sentimentScore > SENTIMENT_THRESHOLDS.BULLISH) {
        mockSentiment.overallSentiment = 'bullish';
      } else if (mockSentiment.sentimentScore < SENTIMENT_THRESHOLDS.BEARISH) {
        mockSentiment.overallSentiment = 'bearish';
      } else {
        mockSentiment.overallSentiment = 'neutral';
      }
      
      historical.push(mockSentiment);
    }
    
    return historical;
  },

  // Mock sentiment data for demo
  getMockSentiment(symbol: string): SentimentData {
    const sentiments: Array<'bullish' | 'neutral' | 'bearish'> = ['bullish', 'neutral', 'bearish'];
    const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
    const score = sentiment === 'bullish' ? 0.6 : sentiment === 'bearish' ? -0.6 : 0;
    
    return {
      id: `${symbol}_${Date.now()}`,
      stockSymbol: symbol,
      overallSentiment: sentiment,
      sentimentScore: score + (Math.random() - 0.5) * 0.3,
      confidence: 0.7 + Math.random() * 0.3,
      newsCount: Math.floor(Math.random() * 20) + 5,
      socialMediaCount: Math.floor(Math.random() * 100) + 20,
      analysisDate: new Date(),
      sources: [],
      aiInsights: this.generateTemplateInsights(symbol, sentiment, score),
    };
  },

  // Real-time sentiment monitoring
  async monitorSentiment(
    symbols: string[],
    callback: (data: SentimentData) => void,
    interval: number = 300000 // 5 minutes
  ) {
    const monitor = async () => {
      for (const symbol of symbols) {
        try {
          // In production, this would fetch real news and analyze
          const sentiment = await this.analyzeStockSentiment(symbol, []);
          callback(sentiment);
        } catch (error) {
          console.error(`Error monitoring ${symbol}:`, error);
        }
      }
    };

    // Initial fetch
    await monitor();

    // Set up interval
    return setInterval(monitor, interval);
  },
};

export default sentimentAnalysis;
