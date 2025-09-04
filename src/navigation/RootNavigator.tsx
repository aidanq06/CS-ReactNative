import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { supabase } from '../services/supabase';
import { User } from '@supabase/supabase-js';
import theme from '../config/theme';

// Import navigators
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';

// Import screens
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import SplashScreen from '../screens/Splash/SplashScreen';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  useEffect(() => {
    // Check authentication status
    checkUser();

    // Listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        if (event === 'SIGNED_IN') {
          // Handle sign in
        } else if (event === 'SIGNED_OUT') {
          // Handle sign out
        }
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      
      // Check if user has seen onboarding
      // This would typically be stored in AsyncStorage
      // For now, we'll skip onboarding if user is logged in
      setHasSeenOnboarding(!!session?.user);
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <>
      <StatusBar style="light" backgroundColor={theme.colors.background} />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: theme.colors.primary,
            background: theme.colors.background,
            card: theme.colors.backgroundSecondary,
            text: theme.colors.text,
            border: theme.colors.border,
            notification: theme.colors.accent,
          },
        }}
      >
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            animationDuration: 300,
          }}
        >
          {!user ? (
            <>
              {!hasSeenOnboarding && (
                <Stack.Screen 
                  name="Onboarding" 
                  component={OnboardingScreen}
                  options={{
                    animation: 'slide_from_right',
                  }}
                />
              )}
              <Stack.Screen 
                name="Auth" 
                component={AuthNavigator}
                options={{
                  animation: 'slide_from_bottom',
                }}
              />
            </>
          ) : (
            <Stack.Screen 
              name="Main" 
              component={MainTabNavigator}
              options={{
                animation: 'fade',
              }}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

export default RootNavigator;
