# Journey 5: Profile and settings

- Spec ID: `profile_settings`
- Maestro: `maestro/journeys/05-profile-settings.yaml`
- Appium: `TestProfileAndSettingsJourney::test_guest_reviews_profile_and_settings`

Precondition: journey 1.

## Steps

**A. Settings from Home**

1. On Home, tap `header_settings`. Expect `settings_appearance_header`.
2. Go back. `home_welcome_card` is visible.

**B. Profile**

3. Tap `tab_profile`. Expect `profile_account_header`.
4. Verify `profile_edit_profile` and `profile_logout`.

**C. Settings from the Profile menu**

5. Tap `profile_settings`. Expect `settings_appearance_header`.
