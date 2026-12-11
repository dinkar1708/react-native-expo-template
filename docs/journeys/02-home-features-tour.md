# Journey 2: Home features tour

- Spec ID: `home_features_tour`
- Maestro: `maestro/journeys/02-home-features-tour.yaml`
- Appium: `TestHomeFeaturesJourney::test_guest_browses_all_home_features`

Precondition: journey 1 (signed in as guest, on the home tab).

## Steps

| #   | Tap                                   | Expect                             | Then |
| --- | ------------------------------------- | ---------------------------------- | ---- |
| 1   | `home_feature_api_integration`        | Title "Repositories (@dinkar1708)" | back |
| 2   | `home_feature_search_filter`          | Title "Search Users"               | back |
| 3   | `home_feature_state_management`       | `counter_hint`                     | back |
| 4   | `home_feature_expo_router_navigation` | `navigation_child1_title`          | back |

After each step the home dashboard (`home_welcome_card`) is visible again. At the end
`home_features_header` is still visible.

The username in the title is the demo default (`dinkar1708`), used to load GitHub repositories.
