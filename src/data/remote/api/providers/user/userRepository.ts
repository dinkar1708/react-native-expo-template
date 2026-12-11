import type { RepositoryListModel } from '@/feature/repository_list/models/repositoryListModel';

import type { ApiClient } from '../../client/apiClient';

/** What the app needs from the user/repository data source. */
export interface UserRepository {
  getRepositories(userName: string, page: number, pageSize: number): Promise<RepositoryListModel[]>;
}

/** The real implementation, backed by the REST API. */
export class RemoteUserRepository implements UserRepository {
  constructor(private readonly apiClient: ApiClient) {}

  getRepositories(
    userName: string,
    page: number,
    pageSize: number,
  ): Promise<RepositoryListModel[]> {
    return this.apiClient.getRepositories(userName, page, pageSize);
  }
}
