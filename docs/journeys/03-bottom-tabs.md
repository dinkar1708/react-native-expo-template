# Journey 3: Bottom tabs

- Spec ID: `bottom_tabs`
- Maestro: `maestro/journeys/03-bottom-tabs.yaml`
- Appium: `TestBottomTabsJourney::test_guest_navigates_bottom_tabs_round_trip`

Precondition: journey 1.

## Steps

1. On Home: `home_welcome_card` is visible.
2. Tap `tab_explore`. Expect `explore_discover_header`.
3. Verify `explore_trending_header` and the three cards:
   `explore_trending_popular_repositories`, `explore_trending_active_users`,
   `explore_trending_featured_projects`.
4. Tap `tab_profile`. Expect `profile_account_header`.
5. Verify `profile_edit_profile`.
6. Tap `tab_home`. Expect `home_welcome_card` and `home_features_header`.
