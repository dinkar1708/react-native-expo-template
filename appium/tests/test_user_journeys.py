"""
User journey E2E tests.

Each test class implements one journey from docs/journeys/*.md.
Expected values are defined in appium/journey_specs.py.
"""

from __future__ import annotations

from journey_specs import (
    EXPLORE_TRENDING_DESTINATIONS,
    GUEST_ONBOARDING_FEATURE_IDS,
    GUEST_ONBOARDING_WELCOME_SUBTITLE_ID,
    HOME_FEATURE_DESTINATIONS,
    PROFILE_EDIT_PROFILE_ID,
    PROFILE_LOGOUT_ID,
    SETTINGS_APPEARANCE_ID,
)
from pages.app_pages import AppSession


class TestGuestOnboardingJourney:
    """Journey 1: docs/journeys/01-guest-onboarding.md"""

    def test_guest_user_sees_home_dashboard(self, app_session: AppSession):
        home = app_session.home

        home.wait_for_screen()
        assert home.is_test_id_visible("home_welcome_card")
        assert home.is_test_id_visible(GUEST_ONBOARDING_WELCOME_SUBTITLE_ID)
        assert home.is_test_id_visible("home_features_header")
        for test_id in GUEST_ONBOARDING_FEATURE_IDS:
            assert home.is_test_id_visible(test_id)


class TestHomeFeaturesJourney:
    """Journey 2: docs/journeys/02-home-features-tour.md"""

    def test_guest_browses_all_home_features(self, app_session: AppSession):
        home = app_session.home
        home.wait_for_screen()

        for card_id, expected_screen in HOME_FEATURE_DESTINATIONS:
            home.return_to_home_tab()
            home.tap_test_id(card_id)
            home.wait_until_screen(expected_screen)
            home.go_back_to_home()


class TestBottomTabsJourney:
    """Journey 3: docs/journeys/03-bottom-tabs.md"""

    def test_guest_navigates_bottom_tabs_round_trip(self, app_session: AppSession):
        home = app_session.home
        explore = app_session.explore
        profile = app_session.profile

        home.wait_for_screen()
        assert home.is_test_id_visible("home_welcome_card")

        explore.open_from_tabs()
        assert explore.are_all_trending_cards_visible()

        profile.open_from_tabs()
        assert home.is_test_id_visible(PROFILE_EDIT_PROFILE_ID)

        home.return_to_home_tab()
        assert home.is_test_id_visible("home_features_header")


class TestExploreDiscoveryJourney:
    """Journey 4: docs/journeys/04-explore-discovery.md"""

    def test_guest_explores_trending_and_detail_screens(self, app_session: AppSession):
        home = app_session.home
        explore = app_session.explore

        explore.open_from_tabs()

        for card_id, expected_screen in EXPLORE_TRENDING_DESTINATIONS:
            explore.ensure_visible()
            home.tap_test_id(card_id)
            home.wait_until_screen(expected_screen)
            home.go_back()
            explore.ensure_visible()

        home.open_settings()
        home.wait_until_screen(SETTINGS_APPEARANCE_ID)
        home.go_back()
        explore.ensure_visible()


class TestProfileAndSettingsJourney:
    """Journey 5: docs/journeys/05-profile-settings.md"""

    def test_guest_reviews_profile_and_settings(self, app_session: AppSession):
        home = app_session.home
        profile = app_session.profile

        home.wait_for_screen()
        home.open_settings()
        home.wait_until_screen(SETTINGS_APPEARANCE_ID)
        home.go_back()
        home.return_to_home_tab()

        profile.open_from_tabs()
        assert home.is_test_id_visible(PROFILE_EDIT_PROFILE_ID)
        assert home.is_test_id_visible(PROFILE_LOGOUT_ID)

        profile.open_settings_from_menu()
        home.wait_until_screen(SETTINGS_APPEARANCE_ID)
