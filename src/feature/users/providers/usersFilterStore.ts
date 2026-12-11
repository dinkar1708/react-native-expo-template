import { create } from 'zustand';

import {
  initialUsersFilter,
  type UsersFilterParameterModel,
} from '../models/usersFilterParameterModel';

interface UsersFilterState {
  filter: UsersFilterParameterModel;
  setQuery: (query: string) => void;
  clear: () => void;
}

/** The search text of the users list. */
export const useUsersFilterStore = create<UsersFilterState>()((set) => ({
  filter: initialUsersFilter,
  setQuery: (query) => set((state) => ({ filter: { ...state.filter, query } })),
  clear: () => set({ filter: initialUsersFilter }),
}));
