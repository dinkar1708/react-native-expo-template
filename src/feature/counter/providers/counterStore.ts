import { create } from 'zustand';

interface CounterState {
  value: number;
  increment: () => void;
  /** Never goes below 0. */
  decrement: () => void;
  reset: () => void;
  setValue: (value: number) => void;
}

/**
 * Counter store: the simplest example of synchronous state with actions
 * (the role `CounterNotifier` plays in the Flutter template).
 */
export const useCounterStore = create<CounterState>()((set) => ({
  value: 0,
  increment: () => set((state) => ({ value: state.value + 1 })),
  decrement: () => set((state) => ({ value: state.value > 0 ? state.value - 1 : state.value })),
  reset: () => set({ value: 0 }),
  setValue: (value) => set({ value }),
}));
