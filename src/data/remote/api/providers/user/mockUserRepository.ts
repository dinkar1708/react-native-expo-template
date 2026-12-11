import type {
  Owner,
  RepositoryListModel,
} from '@/feature/repository_list/models/repositoryListModel';

import type { UserRepository } from './userRepository';

function mockOwner(index: number): Owner {
  return {
    login: `owner${index}`,
    id: 100 + index,
    nodeId: `ownerNode${index}`,
    avatarUrl: `owner_avatar_url${index}`,
    htmlUrl: `owner_html_url${index}`,
    followersUrl: `owner_followers_url${index}`,
    followingUrl: `owner_following_url${index}`,
    gistsUrl: `owner_gists_url${index}`,
    starredUrl: `owner_starred_url${index}`,
    subscriptionsUrl: `owner_subscriptions_url${index}`,
    organizationsUrl: `owner_organizations_url${index}`,
    reposUrl: `owner_repos_url${index}`,
    eventsUrl: `owner_events_url${index}`,
    receivedEventsUrl: `owner_received_events_url${index}`,
    type: 'User',
    isSiteAdmin: index % 2 === 0,
  };
}

const LANGUAGES = ['TypeScript', 'Kotlin', 'Swift', 'Dart', 'Python'];

/** 25 hard-coded repositories, enough to show pagination (page size 10). */
export const hardCodedData: RepositoryListModel[] = Array.from({ length: 25 }, (_, i) => {
  const index = i + 1;
  return {
    id: index,
    nodeId: `node${index}`,
    name: `Repo ${index}`,
    fullName: `Full Name ${index}`,
    isPrivate: index % 2 === 0,
    owner: mockOwner(index),
    htmlUrl: `html_url${index}`,
    description: `Description ${index}`,
    isFork: index % 3 === 0,
    url: `url${index}`,
    language: LANGUAGES[i % LANGUAGES.length],
    stargazersCount: index * 3,
    forksCount: index,
  };
});

/** Returns hard-coded data. Used by the `mock` entry point and by tests. */
export class MockUserRepository implements UserRepository {
  async getRepositories(
    _userName: string,
    page: number,
    pageSize: number,
  ): Promise<RepositoryListModel[]> {
    const startIndex = (page - 1) * pageSize;
    if (startIndex >= hardCodedData.length) {
      return [];
    }
    const endIndex = Math.min(startIndex + pageSize, hardCodedData.length);
    return hardCodedData.slice(startIndex, endIndex);
  }
}
