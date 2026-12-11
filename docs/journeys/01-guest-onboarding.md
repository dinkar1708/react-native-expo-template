# Journey 1: Guest onboarding

- Spec ID: `guest_onboarding`
- Maestro: `maestro/journeys/01-guest-onboarding.yaml`
- Appium: `TestGuestOnboardingJourney::test_guest_user_sees_home_dashboard`

A new user opens the app, continues as a guest and sees the home dashboard.

## Steps

1. Launch the app with a clean state. The login screen shows "Welcome Back!".
2. Scroll down and tap **Continue as Guest** (`login_guest`).
3. The home screen opens (`home_welcome_card`).

## Verify

- [ ] `home_welcome_card`
- [ ] `home_welcome_subtitle`: "Ready to explore? Check out the features below"
- [ ] `home_features_header`
- [ ] `home_feature_api_integration`
- [ ] `home_feature_search_filter`
- [ ] `home_feature_state_management`
- [ ] `home_feature_expo_router_navigation`
