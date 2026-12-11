import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

const clients: QueryClient[] = [];

// TanStack Query keeps garbage-collection timers for its cache. Clear them after each test,
// otherwise Jest waits for them and the test run does not exit.
afterEach(() => {
  clients.forEach((client) => client.clear());
  clients.length = 0;
});

/** Renders a screen with the same providers as the app (query client, safe area). */
export function renderScreen(ui: ReactElement) {
  // No retries and no cache between tests, so failures show up right away.
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false, gcTime: 0 },
    },
  });
  clients.push(queryClient);
  return render(
    <SafeAreaProvider initialMetrics={initialMetrics}>
      <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
    </SafeAreaProvider>,
  );
}
