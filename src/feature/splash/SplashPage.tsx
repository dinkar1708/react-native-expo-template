import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, View } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';

const MIN_SPLASH_MS = 1600;

/**
 * Animated start screen. It restores the saved session and then opens the home tabs,
 * or the login screen when nobody is signed in.
 */
export function SplashPage() {
  const status = useUserSessionStore((state) => state.status);
  const session = useUserSessionStore((state) => state.session);
  const restore = useUserSessionStore((state) => state.restore);

  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const opacity = useState(() => new Animated.Value(0))[0];
  const scale = useState(() => new Animated.Value(0.8))[0];

  useEffect(() => {
    void restore();
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
    ]).start();
    const timer = setTimeout(() => setMinTimeElapsed(true), MIN_SPLASH_MS);
    return () => clearTimeout(timer);
  }, [restore, opacity, scale]);

  if (minTimeElapsed && status === 'ready') {
    return <Redirect href={session ? AppRoutes.homeWithTabs : AppRoutes.login} />;
  }

  return (
    <View style={styles.container} testID="splash_screen">
      <Animated.View style={[styles.center, { opacity, transform: [{ scale }] }]}>
        <View style={styles.logo}>
          <Ionicons name="rocket" size={64} color="#667eea" />
        </View>
        <Text style={[AppTextStyle.headlineMedium, styles.title]}>RN Expo Template</Text>
        <Text style={[AppTextStyle.bodyMedium, styles.subtitle]}>
          Expo, TypeScript, Zustand and TanStack Query
        </Text>
      </Animated.View>
      <ActivityIndicator color="#ffffff" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { alignItems: 'center', gap: 12 },
  logo: { backgroundColor: '#ffffff', padding: 24, borderRadius: 32 },
  title: { color: '#ffffff', fontWeight: '700' },
  subtitle: { color: '#ffffffcc' },
  loader: { position: 'absolute', bottom: 64 },
});
