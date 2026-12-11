import type { TextStyle } from 'react-native';

/** Typography scale (the role of `AppTextStyle` in Flutter). Colors are applied by the caller. */
export const AppTextStyle = {
  headlineMedium: { fontSize: 28, fontWeight: '700', lineHeight: 36 },
  headlineSmall: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
  titleLarge: { fontSize: 22, fontWeight: '700', lineHeight: 28 },
  titleMedium: { fontSize: 16, fontWeight: '600', lineHeight: 24 },
  labelLarge: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  bodyMedium: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  bodySmall: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
} satisfies Record<string, TextStyle>;
