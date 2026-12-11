import { useInfiniteQuery } from '@tanstack/react-query';

import { container } from '@/core/di/container';
import { userRepositoryToken } from '@/data/app_providers/appProviders';

import type { RepositoryListModel } from '../models/repositoryListModel';

export const REPOSITORY_PAGE_SIZE = 10;

/**
 * Paginated repositories for a GitHub user.
 *
 * `useInfiniteQuery` keeps the pages, the "has more" flag and the loading flags, so there is no
 * hand-written pagination state. Searching another user is just a different query key.
 */
export function useRepositories(userName: string) {
  return useInfiniteQuery({
    queryKey: ['repositories', userName],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      container
        .resolve(userRepositoryToken)
        .getRepositories(userName, pageParam, REPOSITORY_PAGE_SIZE),
    // A short page means there is nothing more to load.
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < REPOSITORY_PAGE_SIZE ? undefined : allPages.length + 1,
    select: (data) => data.pages.flat() as RepositoryListModel[],
  });
}
