import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import theme from '../../config/theme';

const HomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.background, theme.colors.backgroundSecondary]}
        style={StyleSheet.absoluteFillObject}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Your market overview</Text>
        
        {/* Placeholder for market summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Market Summary</Text>
          <Text style={styles.cardText}>S&P 500, NASDAQ, DOW</Text>
        </View>
        
        {/* Placeholder for trending stocks */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Trending Stocks</Text>
          <Text style={styles.cardText}>AAPL, TSLA, NVDA</Text>
        </View>
        
        {/* Placeholder for sentiment overview */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sentiment Overview</Text>
          <Text style={styles.cardText}>Market sentiment analysis</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
    paddingTop: 60,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xl,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.base,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  cardText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.textSecondary,
  },
});

export default HomeScreen;
