import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useSnackBarStore, type SnackBarType } from '@/feature/shared/utils/uiUtils';

const BACKGROUND: Record<SnackBarType, string> = {
  success: '#4CAF50',
  error: '#EF5350',
  warning: '#FF9800',
  info: '#2196F3',
};

const ICON: Record<
  SnackBarType,
  'checkmark-circle' | 'alert-circle' | 'warning' | 'information-circle'
> = {
  success: 'checkmark-circle',
  error: 'alert-circle',
  warning: 'warning',
  info: 'information-circle',
};

/** Renders the current snack bar. Mount it once, at the root of the app. */
export function SnackBarHost() {
  const current = useSnackBarStore((state) => state.current);
  const dismiss = useSnackBarStore((state) => state.dismiss);
  const insets = useSafeAreaInsets();
  const opacity = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    if (!current) {
      return;
    }
    opacity.setValue(0);
    Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    const timer = setTimeout(() => dismiss(current.id), current.duration);
    return () => clearTimeout(timer);
  }, [current, dismiss, opacity]);

  if (!current) {
    return null;
  }

  return (
    <Animated.View
      pointerEvents="none"
      testID="snackbar"
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        {
          backgroundColor: BACKGROUND[current.type],
          bottom: Math.max(insets.bottom, 16) + 56,
          opacity,
        },
      ]}
    >
      <Ionicons name={ICON[current.type]} size={22} color="#FFFFFF" />
      <Text style={styles.text}>{current.message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 12,
    elevation: 6,
  },
  text: { flex: 1, color: '#FFFFFF', fontSize: 14 },
});
