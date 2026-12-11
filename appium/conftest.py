"""Pytest fixtures for the Appium E2E tests."""

from __future__ import annotations

import os
import time
from typing import Generator

import pytest
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.options.ios import XCUITestOptions
from appium.webdriver.webdriver import WebDriver

from journey_specs import ALL_JOURNEYS
from pages.app_pages import AppSession

ANDROID_PACKAGE = "com.example.rnexpotemplate.dev"
IOS_BUNDLE_ID = "com.example.rnexpotemplate.dev"


def pytest_configure(config):
    config.addinivalue_line(
        "markers",
        "journey(spec_id): marks a test as implementing a documented user journey",
    )


def _server_url() -> str:
    return os.getenv("APPIUM_SERVER_URL", "http://127.0.0.1:4723")


def _build_android_driver() -> WebDriver:
    options = UiAutomator2Options()
    options.platform_name = "Android"
    options.automation_name = "UiAutomator2"
    options.device_name = os.getenv("APPIUM_DEVICE_NAME", "Android Emulator")
    options.app_package = os.getenv("APPIUM_APP_PACKAGE", ANDROID_PACKAGE)
    options.app_activity = os.getenv("APPIUM_APP_ACTIVITY", ".MainActivity")
    options.no_reset = os.getenv("APPIUM_NO_RESET", "true").lower() == "true"
    options.auto_grant_permissions = True
    options.set_capability("appium:uiautomator2ServerLaunchTimeout", 60000)
    if os.getenv("APPIUM_APP_PATH"):
        options.app = os.environ["APPIUM_APP_PATH"]
    return webdriver.Remote(_server_url(), options=options)


def _build_ios_driver() -> WebDriver:
    options = XCUITestOptions()
    options.platform_name = "iOS"
    options.automation_name = "XCUITest"
    options.device_name = os.getenv("APPIUM_DEVICE_NAME", "iPhone 16")
    options.platform_version = os.getenv("APPIUM_PLATFORM_VERSION", "18.0")
    options.bundle_id = os.getenv("APPIUM_BUNDLE_ID", IOS_BUNDLE_ID)
    options.no_reset = os.getenv("APPIUM_NO_RESET", "true").lower() == "true"
    if os.getenv("APPIUM_APP_PATH"):
        options.app = os.environ["APPIUM_APP_PATH"]
    return webdriver.Remote(_server_url(), options=options)


def _app_id() -> str:
    if os.getenv("APPIUM_PLATFORM", "android").lower() == "ios":
        return os.getenv("APPIUM_BUNDLE_ID", IOS_BUNDLE_ID)
    return os.getenv("APPIUM_APP_PACKAGE", ANDROID_PACKAGE)


@pytest.fixture(scope="function")
def driver() -> Generator[WebDriver, None, None]:
    platform = os.getenv("APPIUM_PLATFORM", "android").lower()
    session = _build_ios_driver() if platform == "ios" else _build_android_driver()
    session.implicitly_wait(int(os.getenv("APPIUM_IMPLICIT_WAIT", "5")))
    yield session
    session.quit()


@pytest.fixture(scope="function")
def app_session(driver: WebDriver) -> AppSession:
    """A fresh app start with a guest login: the starting point of the user journeys."""
    driver.terminate_app(_app_id())
    driver.activate_app(_app_id())
    time.sleep(2)
    session = AppSession(driver)
    session.login_as_guest()
    return session


def pytest_collection_modifyitems(items):
    """Attach the journey doc path to each test, for clearer reports."""
    journey_by_class = {meta.test_class: meta for meta in ALL_JOURNEYS}
    for item in items:
        meta = journey_by_class.get(item.cls.__name__ if item.cls else "")
        if meta:
            item.add_marker(pytest.mark.journey(meta.spec_id))
            item.user_properties.append(("journey_doc", meta.doc_path))
