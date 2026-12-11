import { useThemeModeStore, type ThemeMode } from '@/feature/shared/providers/themeModeStore';

/** App colors, inspired by clean food-delivery apps. */
export interface AppColor {
  textPrimary: string;
  textSecondary: string;
  divider: string;
  gray: string;
  backgroundPrimary: string;
  backgroundSecondary: string;
  cardBackground: string;
  primaryColor: string;
  accentColor: string;
  successColor: string;
  errorColor: string;
  warningColor: string;
  surfaceColor: string;
  onPrimary: string;
}

export const lightColor: AppColor = {
  textPrimary: '#1C1C1C',
  textSecondary: '#696969',
  divider: '#E8E8E8',
  gray: '#9E9E9E',
  backgroundPrimary: '#FFFFFF',
  backgroundSecondary: '#F8F8F8',
  cardBackground: '#FFFFFF',
  primaryColor: '#E23744',
  accentColor: '#FC8019',
  successColor: '#48C479',
  errorColor: '#E84849',
  warningColor: '#FFA931',
  surfaceColor: '#FAFAFA',
  onPrimary: '#FFFFFF',
};

export const darkColor: AppColor = {
  textPrimary: '#FFFFFF',
  textSecondary: '#B0B0B0',
  divider: '#2C2C2C',
  gray: '#7A7A7A',
  backgroundPrimary: '#121212',
  backgroundSecondary: '#1E1E1E',
  cardBackground: '#1E1E1E',
  primaryColor: '#FF6B6B',
  accentColor: '#FF9051',
  successColor: '#5DD39E',
  errorColor: '#FF6B6B',
  warningColor: '#FFB74D',
  surfaceColor: '#2C2C2C',
  onPrimary: '#121212',
};

export function colorsForMode(mode: ThemeMode): AppColor {
  return mode === 'dark' ? darkColor : lightColor;
}

/** The colors for the current theme mode (the role of `context.color` in Flutter). */
export function useAppColor(): AppColor {
  const mode = useThemeModeStore((state) => state.mode);
  return colorsForMode(mode);
}
