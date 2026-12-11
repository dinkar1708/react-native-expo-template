import { create } from 'zustand';

export type SnackBarType = 'success' | 'error' | 'info' | 'warning';

export interface SnackBarMessage {
  id: number;
  message: string;
  type: SnackBarType;
  duration: number;
}

interface SnackBarState {
  current: SnackBarMessage | null;
  show: (message: string, type: SnackBarType, duration: number) => void;
  dismiss: (id?: number) => void;
}

let nextId = 1;

export const useSnackBarStore = create<SnackBarState>()((set, get) => ({
  current: null,
  show: (message, type, duration) => set({ current: { id: nextId++, message, type, duration } }),
  dismiss: (id) => {
    if (id === undefined || get().current?.id === id) {
      set({ current: null });
    }
  },
}));

/**
 * Shows a floating message at the bottom of the screen.
 * Rendered by `SnackBarHost`, which is mounted once in the root layout.
 */
export function showSnackBar(
  message: string,
  options: { type?: SnackBarType; duration?: number } = {},
): void {
  useSnackBarStore.getState().show(message, options.type ?? 'info', options.duration ?? 3000);
}
