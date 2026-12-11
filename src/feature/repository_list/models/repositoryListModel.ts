export interface Owner {
  login: string;
  id: number;
  nodeId: string;
  avatarUrl: string;
  htmlUrl: string;
  followersUrl: string;
  followingUrl: string;
  gistsUrl: string;
  starredUrl: string;
  subscriptionsUrl: string;
  organizationsUrl: string;
  reposUrl: string;
  eventsUrl: string;
  receivedEventsUrl: string;
  type: string;
  isSiteAdmin: boolean;
}

export interface RepositoryListModel {
  id: number;
  nodeId: string;
  name: string;
  fullName: string;
  isPrivate: boolean;
  owner: Owner;
  htmlUrl: string;
  description: string | null;
  isFork: boolean;
  url: string | null;
  language?: string | null;
  stargazersCount?: number | null;
  forksCount?: number | null;
}

/** Shape of the GitHub REST API response (snake_case). */
type Json = Record<string, any>;

export function ownerFromJson(json: Json): Owner {
  return {
    login: json.login,
    id: json.id,
    nodeId: json.node_id,
    avatarUrl: json.avatar_url,
    htmlUrl: json.html_url,
    followersUrl: json.followers_url,
    followingUrl: json.following_url,
    gistsUrl: json.gists_url,
    starredUrl: json.starred_url,
    subscriptionsUrl: json.subscriptions_url,
    organizationsUrl: json.organizations_url,
    reposUrl: json.repos_url,
    eventsUrl: json.events_url,
    receivedEventsUrl: json.received_events_url,
    type: json.type,
    isSiteAdmin: json.site_admin,
  };
}

export function repositoryFromJson(json: Json): RepositoryListModel {
  return {
    id: json.id,
    nodeId: json.node_id,
    name: json.name,
    fullName: json.full_name,
    isPrivate: json.private,
    owner: ownerFromJson(json.owner),
    htmlUrl: json.html_url,
    description: json.description ?? null,
    isFork: json.fork,
    url: json.url ?? null,
    language: json.language ?? null,
    stargazersCount: json.stargazers_count ?? null,
    forksCount: json.forks_count ?? null,
  };
}
