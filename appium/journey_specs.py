"""
Journey specifications: the single source of truth for the automated E2E tests.

Keep in sync with:
- docs/journeys/*.md
- maestro/journeys/*.yaml
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Tuple


@dataclass(frozen=True)
class JourneyMeta:
    spec_id: str
    doc_path: str
    maestro_flow: str
    test_class: str
    test_method: str
    summary: str


GUEST_ONBOARDING = JourneyMeta(
    spec_id="guest_onboarding",
    doc_path="docs/journeys/01-guest-onboarding.md",
    maestro_flow="maestro/journeys/01-guest-onboarding.yaml",
    test_class="TestGuestOnboardingJourney",
    test_method="test_guest_user_sees_home_dashboard",
    summary="Guest login and home dashboard verification",
)

HOME_FEATURES_TOUR = JourneyMeta(
    spec_id="home_features_tour",
    doc_path="docs/journeys/02-home-features-tour.md",
    maestro_flow="maestro/journeys/02-home-features-tour.yaml",
    test_class="TestHomeFeaturesJourney",
    test_method="test_guest_browses_all_home_features",
    summary="Open each home feature card and return",
)

BOTTOM_TABS = JourneyMeta(
    spec_id="bottom_tabs",
    doc_path="docs/journeys/03-bottom-tabs.md",
    maestro_flow="maestro/journeys/03-bottom-tabs.yaml",
    test_class="TestBottomTabsJourney",
    test_method="test_guest_navigates_bottom_tabs_round_trip",
    summary="Navigate Home, Explore, Profile, then Home again",
)

EXPLORE_DISCOVERY = JourneyMeta(
    spec_id="explore_discovery",
    doc_path="docs/journeys/04-explore-discovery.md",
    maestro_flow="maestro/journeys/04-explore-discovery.yaml",
    test_class="TestExploreDiscoveryJourney",
    test_method="test_guest_explores_trending_and_detail_screens",
    summary="Explore trending cards and settings",
)

PROFILE_SETTINGS = JourneyMeta(
    spec_id="profile_settings",
    doc_path="docs/journeys/05-profile-settings.md",
    maestro_flow="maestro/journeys/05-profile-settings.yaml",
    test_class="TestProfileAndSettingsJourney",
    test_method="test_guest_reviews_profile_and_settings",
    summary="Settings from home and profile",
)

ALL_JOURNEYS: Tuple[JourneyMeta, ...] = (
    GUEST_ONBOARDING,
    HOME_FEATURES_TOUR,
    BOTTOM_TABS,
    EXPLORE_DISCOVERY,
    PROFILE_SETTINGS,
)

# Journey 1: verification targets.
GUEST_ONBOARDING_WELCOME_SUBTITLE_ID = "home_welcome_subtitle"
GUEST_ONBOARDING_FEATURE_IDS: Tuple[str, ...] = (
    "home_feature_api_integration",
    "home_feature_search_filter",
    "home_feature_state_management",
    "home_feature_expo_router_navigation",
)

# Journey 2: test id of the card to tap -> text (or test id) expected on the next screen.
HOME_FEATURE_DESTINATIONS: Tuple[Tuple[str, str], ...] = (
    ("home_feature_api_integration", "Repositories"),
    ("home_feature_search_filter", "Search Users"),
    ("home_feature_state_management", "counter_hint"),
    ("home_feature_expo_router_navigation", "navigation_child1_title"),
)

# Journey 4: trending card test id -> text expected on the next screen.
EXPLORE_TRENDING_DESTINATIONS: Tuple[Tuple[str, str], ...] = (
    ("explore_trending_popular_repositories", "Repositories"),
    ("explore_trending_active_users", "Search Users"),
    ("explore_trending_featured_projects", "Featured"),
)

SETTINGS_APPEARANCE_ID = "settings_appearance_header"

# Journey 3 and 5: profile screen.
PROFILE_ACCOUNT_HEADER_ID = "profile_account_header"
PROFILE_EDIT_PROFILE_ID = "profile_edit_profile"
PROFILE_LOGOUT_ID = "profile_logout"
