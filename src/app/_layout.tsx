import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ApiError } from '@/data/remote/api/error/apiError';
import { useThemeModeStore } from '@/feature/shared/providers/themeModeStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { SnackBarHost } from '@/feature/shared/widgets/SnackBarHost';

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Do not retry client errors (4xx): the same request will fail again.
        retry: (failureCount, error) => {
          const status = error instanceof ApiError ? error.statusCode : undefined;
          if (status !== undefined && status >= 400 && status < 500) return false;
          return failureCount < 2;
        },
        staleTime: 30_000,
      },
    },
  });
}

/** Root of the app: providers, theme and the navigation stack. */
export default function RootLayout() {
  const [queryClient] = useState(createQueryClient);
  const mode = useThemeModeStore((state) => state.mode);
  const colors = useAppColor();

  const base = mode === 'dark' ? DarkTheme : DefaultTheme;
  const theme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primaryColor,
      background: colors.backgroundPrimary,
      card: colors.backgroundPrimary,
      text: colors.textPrimary,
      border: colors.divider,
    },
  };

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={theme}>
          <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
          <Stack
            screenOptions={{ headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal' }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="login" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="navigation"
              options={({ route }) => ({
                title: (route.params as { title?: string } | undefined)?.title ?? 'Navigation',
              })}
            />
          </Stack>
          <SnackBarHost />
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
