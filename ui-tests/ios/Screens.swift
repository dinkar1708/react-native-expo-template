import XCTest

/// Login screen: sign in with a username and password, or continue as a guest.
final class LoginScreen: BaseScreen {
    func assertShown() -> LoginScreen {
        waitFor("login_username")
        return self
    }

    func signIn(username: String, password: String) -> HomeScreen {
        type("login_username", username)
        type("login_password", password)
        tap("login_submit")
        return HomeScreen(app: app)
    }

    func continueAsGuest() -> HomeScreen {
        scrollToAndTap("login_guest")
        capture("after-guest-tap")
        return HomeScreen(app: app)
    }
}

/// Home tab: the welcome card and the feature list.
final class HomeScreen: BaseScreen {
    func assertDashboardShown() -> HomeScreen {
        waitFor("home_welcome_card")
        XCTAssertFalse(element("home_welcome_subtitle").label.isEmpty)
        return self
    }

    func openApiIntegration() -> RepositoryListScreen {
        tap("home_feature_api_integration")
        return RepositoryListScreen(app: app)
    }

    func openCodeSamples() -> SamplesListScreen {
        tap("home_feature_explore_samples")
        return SamplesListScreen(app: app)
    }
}

/// Repository list: search field and the result count.
final class RepositoryListScreen: BaseScreen {
    func searchFor(_ query: String) -> RepositoryListScreen {
        type("repositories_search_input", query)
        return self
    }

    func assertCountShown() -> RepositoryListScreen {
        let count = waitFor("repositories_count").label
        XCTAssertNotNil(
            count.range(of: #"^\d+ repositories"#, options: .regularExpression),
            "Unexpected count text: \"\(count)\""
        )
        return self
    }
}

/// Code samples list.
final class SamplesListScreen: BaseScreen {
    func openNativeModuleSample() -> NativeModuleScreen {
        scrollToAndTap("sample_native-module")
        return NativeModuleScreen(app: app)
    }
}

/// Native module sample: calling the Swift side of `NativeConfig` through `NativeBridge`.
final class NativeModuleScreen: BaseScreen {
    func callNativeModule() -> NativeModuleScreen {
        let button = element("native_module_call")
        if button.waitForExistence(timeout: 5) {
            button.tap()
        } else {
            // Fall back to the button's accessibility label.
            let byLabel = app.buttons["Call native module"]
            XCTAssertTrue(byLabel.waitForExistence(timeout: BaseScreen.timeout), "No native module button")
            byLabel.tap()
        }
        return self
    }

    func assertResultShown() -> NativeModuleScreen {
        let result = waitFor("native_module_result").label
        XCTAssertTrue(
            result.hasPrefix("Native call finished"),
            "Native call did not finish: \"\(result)\""
        )
        return self
    }
}
