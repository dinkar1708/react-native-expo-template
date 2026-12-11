# Journey 4: Explore discovery

- Spec ID: `explore_discovery`
- Maestro: `maestro/journeys/04-explore-discovery.yaml`
- Appium: `TestExploreDiscoveryJourney::test_guest_explores_trending_and_detail_screens`

Precondition: journey 1.

## Steps

1. Tap `tab_explore`. Expect `explore_discover_header` and `explore_trending_header`.
2. Tap each trending card, check the title, go back:

| Card                                    | Expect                       |
| --------------------------------------- | ---------------------------- |
| `explore_trending_popular_repositories` | "Repositories (@dinkar1708)" |
| `explore_trending_active_users`         | "Search Users"               |
| `explore_trending_featured_projects`    | "Featured (@dinkar1708)"     |

3. Tap `header_settings`. Expect `settings_appearance_header`. Go back to Explore.
