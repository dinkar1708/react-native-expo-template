import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark';

interface ThemeModeState {
  mode: ThemeMode;
  toggle: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

/** App-wide theme switching (light by default, like the Flutter template). */
export const useThemeModeStore = create<ThemeModeState>()((set) => ({
  mode: 'light',
  toggle: () => set((state) => ({ mode: state.mode === 'light' ? 'dark' : 'light' })),
  setThemeMode: (mode) => set({ mode }),
}));
