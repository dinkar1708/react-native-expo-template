import { Stack } from 'expo-router';
import type { ReactNode } from 'react';

interface SharedAppBarProps {
  title: string;
  /** Buttons shown at the right of the header. */
  right?: () => ReactNode;
}

/**
 * Sets the header of the current screen. Render it anywhere inside a screen.
 * The header itself is drawn by the navigator (see `src/app/_layout.tsx`).
 */
export function SharedAppBar({ title, right }: SharedAppBarProps) {
  return <Stack.Screen options={{ title, headerRight: right }} />;
}
