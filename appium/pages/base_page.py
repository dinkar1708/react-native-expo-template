"""Shared helpers for the Appium page objects."""

from __future__ import annotations

import os
from typing import Tuple

from appium.webdriver.common.appiumby import AppiumBy
from appium.webdriver.webdriver import WebDriver
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

Locator = Tuple[str, str]


class BasePage:
    def __init__(self, driver: WebDriver) -> None:
        self.driver = driver
        self.timeout = int(os.getenv("APPIUM_EXPLICIT_WAIT", "15"))

    @property
    def platform(self) -> str:
        return os.getenv("APPIUM_PLATFORM", "android").lower()

    # --- locators -----------------------------------------------------------------------------

    def test_id(self, test_id: str) -> Locator:
        """React Native `testID`: resource-id on Android, accessibility identifier on iOS."""
        if self.platform == "ios":
            return (AppiumBy.ACCESSIBILITY_ID, test_id)
        return (AppiumBy.ANDROID_UIAUTOMATOR, f'new UiSelector().resourceId("{test_id}")')

    def text_contains(self, text: str) -> Locator:
        if self.platform == "ios":
            predicate = f'label CONTAINS "{text}" OR name CONTAINS "{text}" OR value CONTAINS "{text}"'
            return (AppiumBy.IOS_PREDICATE, predicate)
        return (AppiumBy.ANDROID_UIAUTOMATOR, f'new UiSelector().textContains("{text}")')

    # --- waits --------------------------------------------------------------------------------

    def wait_until_visible(self, locator: Locator):
        return WebDriverWait(self.driver, self.timeout).until(
            EC.visibility_of_element_located(locator)
        )

    def wait_until_clickable(self, locator: Locator):
        return WebDriverWait(self.driver, self.timeout).until(
            EC.element_to_be_clickable(locator)
        )

    # --- actions ------------------------------------------------------------------------------

    def tap_test_id(self, test_id: str) -> None:
        self.wait_until_clickable(self.test_id(test_id)).click()

    def is_test_id_visible(self, test_id: str) -> bool:
        try:
            self.wait_until_visible(self.test_id(test_id))
            return True
        except Exception:
            return False

    def is_test_id_present(self, test_id: str) -> bool:
        try:
            self.driver.find_element(*self.test_id(test_id))
            return True
        except Exception:
            return False

    def wait_until_screen(self, text_or_id: str):
        """Waits for text on the screen, or for a test id (ids contain an underscore)."""
        if "_" in text_or_id and " " not in text_or_id:
            return self.wait_until_visible(self.test_id(text_or_id))
        return self.wait_until_visible(self.text_contains(text_or_id))

    def go_back(self) -> None:
        if self.platform == "ios":
            # iOS has no system back button: use the navigation bar button.
            self.driver.find_element(AppiumBy.IOS_PREDICATE, 'name == "Back" OR label == "Back"').click()
        else:
            self.driver.back()
