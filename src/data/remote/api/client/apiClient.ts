import type { AxiosInstance } from 'axios';

import {
  repositoryFromJson,
  type RepositoryListModel,
} from '@/feature/repository_list/models/repositoryListModel';

import { ApiPath } from './apiConstants';

/**
 * Typed REST client. Each method is one endpoint (the role Retrofit plays in the Flutter template).
 */
export class ApiClient {
  constructor(private readonly http: AxiosInstance) {}

  /**
   * GET users/{username}/repos?page=&per_page=
   * A public GitHub endpoint: it needs no token, and GitHub answers 401 to a token it does not know
   * (such as the simulated login's token), so the auth token is not sent.
   */
  async getRepositories(
    username: string,
    page: number,
    pageSize: number,
  ): Promise<RepositoryListModel[]> {
    const response = await this.http.get<unknown[]>(
      `${ApiPath.users}/${encodeURIComponent(username)}/repos`,
      { params: { page, per_page: pageSize }, skipAuth: true },
    );
    return response.data.map((item) => repositoryFromJson(item as Record<string, unknown>));
  }
}
