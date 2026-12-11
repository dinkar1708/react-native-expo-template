"""Page objects: login, home, explore, profile and the bundle used by the journey tests."""

from __future__ import annotations

from appium.webdriver.webdriver import WebDriver
from selenium.common.exceptions import TimeoutException

from pages.base_page import BasePage


class LoginPage(BasePage):
    def wait_for_login_screen(self) -> None:
        self.wait_until_visible(self.test_id("login_guest"))

    def continue_as_guest(self) -> None:
        self.tap_test_id("login_guest")


class HomePage(BasePage):
    def wait_for_screen(self) -> None:
        self.wait_until_visible(self.test_id("home_welcome_card"))

    def open_tab(self, tab: str) -> None:
        self.tap_test_id(f"tab_{tab}")

    def return_to_home_tab(self) -> None:
        self.open_tab("home")
        self.wait_for_screen()

    def open_settings(self) -> None:
        self.tap_test_id("header_settings")

    def go_back_to_home(self, max_attempts: int = 5) -> None:
        for _ in range(max_attempts):
            if self.is_test_id_present("home_welcome_card"):
                return
            self.go_back()
        self.wait_for_screen()


class ExplorePage(BasePage):
    TRENDING_IDS = (
        "explore_trending_popular_repositories",
        "explore_trending_active_users",
        "explore_trending_featured_projects",
    )

    def open_from_tabs(self) -> None:
        self.tap_test_id("tab_explore")
        self.wait_until_visible(self.test_id("explore_discover_header"))

    def ensure_visible(self) -> None:
        self.wait_until_visible(self.test_id("explore_discover_header"))

    def are_all_trending_cards_visible(self) -> bool:
        return all(self.is_test_id_visible(test_id) for test_id in self.TRENDING_IDS)


class ProfilePage(BasePage):
    def open_from_tabs(self) -> None:
        self.tap_test_id("tab_profile")
        self.wait_until_visible(self.test_id("profile_account_header"))

    def open_settings_from_menu(self) -> None:
        self.tap_test_id("profile_settings")


class AppSession:
    """All page objects for one app run."""

    def __init__(self, driver: WebDriver) -> None:
        self.driver = driver
        self.login = LoginPage(driver)
        self.home = HomePage(driver)
        self.explore = ExplorePage(driver)
        self.profile = ProfilePage(driver)

    def login_as_guest(self) -> None:
        try:
            self.login.wait_for_login_screen()
            self.login.continue_as_guest()
        except TimeoutException:
            # Already signed in from an earlier run.
            if not self.home.is_test_id_present("home_welcome_card"):
                raise
        self.home.wait_for_screen()
