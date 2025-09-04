import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Supabase configuration
// TODO: Move these to environment variables
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

// Create Supabase client with React Native AsyncStorage
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database types (will be generated from Supabase)
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          full_name: string | null;
          avatar_url: string | null;
          is_premium: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          is_premium?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          is_premium?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      watchlists: {
        Row: {
          id: string;
          user_id: string;
          stock_symbol: string;
          stock_name: string;
          added_at: string;
          notes: string | null;
          price_alert_above: number | null;
          price_alert_below: number | null;
          sentiment_alert_enabled: boolean;
        };
        Insert: {
          id?: string;
          user_id: string;
          stock_symbol: string;
          stock_name: string;
          added_at?: string;
          notes?: string | null;
          price_alert_above?: number | null;
          price_alert_below?: number | null;
          sentiment_alert_enabled?: boolean;
        };
        Update: {
          id?: string;
          user_id?: string;
          stock_symbol?: string;
          stock_name?: string;
          added_at?: string;
          notes?: string | null;
          price_alert_above?: number | null;
          price_alert_below?: number | null;
          sentiment_alert_enabled?: boolean;
        };
      };
      sentiment_history: {
        Row: {
          id: string;
          stock_symbol: string;
          sentiment_score: number;
          sentiment_label: 'bullish' | 'neutral' | 'bearish';
          confidence: number;
          news_count: number;
          social_count: number;
          analysis_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          stock_symbol: string;
          sentiment_score: number;
          sentiment_label: 'bullish' | 'neutral' | 'bearish';
          confidence: number;
          news_count: number;
          social_count: number;
          analysis_date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          stock_symbol?: string;
          sentiment_score?: number;
          sentiment_label?: 'bullish' | 'neutral' | 'bearish';
          confidence?: number;
          news_count?: number;
          social_count?: number;
          analysis_date?: string;
          created_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: 'price_alert' | 'sentiment_alert' | 'news_alert';
          title: string;
          message: string;
          data: any;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: 'price_alert' | 'sentiment_alert' | 'news_alert';
          title: string;
          message: string;
          data?: any;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: 'price_alert' | 'sentiment_alert' | 'news_alert';
          title?: string;
          message?: string;
          data?: any;
          is_read?: boolean;
          created_at?: string;
        };
      };
      notification_settings: {
        Row: {
          id: string;
          user_id: string;
          push_enabled: boolean;
          email_enabled: boolean;
          price_alerts: boolean;
          sentiment_alerts: boolean;
          news_alerts: boolean;
          daily_digest: boolean;
          weekly_report: boolean;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          push_enabled?: boolean;
          email_enabled?: boolean;
          price_alerts?: boolean;
          sentiment_alerts?: boolean;
          news_alerts?: boolean;
          daily_digest?: boolean;
          weekly_report?: boolean;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          push_enabled?: boolean;
          email_enabled?: boolean;
          price_alerts?: boolean;
          sentiment_alerts?: boolean;
          news_alerts?: boolean;
          daily_digest?: boolean;
          weekly_report?: boolean;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// Helper functions for common Supabase operations
export const supabaseHelpers = {
  // Auth helpers
  async signUp(email: string, password: string, username?: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });
    return { data, error };
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    return { data, error };
  },

  async getUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  // Profile helpers
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    return { data, error };
  },

  async updateProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    return { data, error };
  },

  // Watchlist helpers
  async getWatchlist(userId: string) {
    const { data, error } = await supabase
      .from('watchlists')
      .select('*')
      .eq('user_id', userId)
      .order('added_at', { ascending: false });
    return { data, error };
  },

  async addToWatchlist(userId: string, stock: any) {
    const { data, error } = await supabase
      .from('watchlists')
      .insert({
        user_id: userId,
        stock_symbol: stock.symbol,
        stock_name: stock.name,
      })
      .select()
      .single();
    return { data, error };
  },

  async removeFromWatchlist(userId: string, stockSymbol: string) {
    const { error } = await supabase
      .from('watchlists')
      .delete()
      .eq('user_id', userId)
      .eq('stock_symbol', stockSymbol);
    return { error };
  },

  // Sentiment helpers
  async getLatestSentiment(stockSymbol: string) {
    const { data, error } = await supabase
      .from('sentiment_history')
      .select('*')
      .eq('stock_symbol', stockSymbol)
      .order('analysis_date', { ascending: false })
      .limit(1)
      .single();
    return { data, error };
  },

  async getSentimentHistory(stockSymbol: string, limit = 30) {
    const { data, error } = await supabase
      .from('sentiment_history')
      .select('*')
      .eq('stock_symbol', stockSymbol)
      .order('analysis_date', { ascending: false })
      .limit(limit);
    return { data, error };
  },

  // Notification helpers
  async getNotifications(userId: string, limit = 50) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    return { data, error };
  },

  async markNotificationAsRead(notificationId: string) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId);
    return { error };
  },

  async getNotificationSettings(userId: string) {
    const { data, error } = await supabase
      .from('notification_settings')
      .select('*')
      .eq('user_id', userId)
      .single();
    return { data, error };
  },

  async updateNotificationSettings(userId: string, settings: any) {
    const { data, error } = await supabase
      .from('notification_settings')
      .upsert({
        user_id: userId,
        ...settings,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    return { data, error };
  },
};

export default supabase;
