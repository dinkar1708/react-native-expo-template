import { useQuery } from '@tanstack/react-query';

import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';

import { useUsersFilterStore } from './usersFilterStore';
import type { UserModel } from '../models/userModel';

/** Filters users by name (case insensitive). An empty query returns everyone. */
export function filterUsers(users: UserModel[], query: string): UserModel[] {
  const normalized = query.trim().toLowerCase();
  if (normalized.length === 0) return users;
  return users.filter((user) => user.name.toLowerCase().includes(normalized));
}

/**
 * Query definition for the users list. The username is part of the query key, so the list
 * reloads automatically when the user logs in or out.
 */
function usersQueryOptions(loggedInUser: string) {
  return {
    queryKey: ['users', loggedInUser] as const,
    // TODO: read from the API later.
    queryFn: async (): Promise<UserModel[]> => [
      { id: 1, name: loggedInUser },
      { id: 2, name: 'Demo User' },
    ],
  };
}

function useLoggedInUsername(): string {
  return useUserSessionStore((state) => state.session?.username) ?? 'google';
}

/** All users. */
export function useUsersQuery() {
  return useQuery(usersQueryOptions(useLoggedInUsername()));
}

/** The users list with the search text applied (the role of `filteredUsers` in Flutter). */
export function useFilteredUsers() {
  const query = useUsersFilterStore((state) => state.filter.query);
  return useQuery({
    ...usersQueryOptions(useLoggedInUsername()),
    select: (users) => filterUsers(users, query),
  });
}
