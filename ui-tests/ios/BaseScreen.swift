import XCTest

/// Shared helpers for the screen classes. React Native exposes a view's `testID` as the iOS accessibility
/// identifier, so the same ids work here and in the Android tests and the Maestro journeys.
class BaseScreen {
    let app: XCUIApplication
    static let timeout: TimeInterval = 20

    init(app: XCUIApplication) {
        self.app = app
    }

    func element(_ id: String) -> XCUIElement {
        app.descendants(matching: .any).matching(identifier: id).firstMatch
    }

    @discardableResult
    func waitFor(
        _ id: String,
        file: StaticString = #filePath,
        line: UInt = #line
    ) -> XCUIElement {
        let target = element(id)
        XCTAssertTrue(
            target.waitForExistence(timeout: BaseScreen.timeout),
            "Timed out waiting for \"\(id)\"",
            file: file,
            line: line
        )
        return target
    }

    func tap(_ id: String) {
        closeDevMenuIfOpen()
        waitFor(id).tap()
    }

    /// Debug builds can open the React Native dev menu (an action sheet) over the app. It covers
    /// the buttons the tests tap, so close it with Cancel. Returns true if it was open.
    @discardableResult
    func closeDevMenuIfOpen() -> Bool {
        guard app.staticTexts["React Native Dev Menu"].exists else { return false }
        if app.buttons["Cancel"].exists {
            app.buttons["Cancel"].tap()
        }
        return true
    }

    /// Attaches a screenshot to the test report under the given name.
    func capture(_ name: String) {
        XCTContext.runActivity(named: name) { activity in
            let shot = XCTAttachment(screenshot: app.screenshot())
            shot.name = name
            shot.lifetime = .keepAlways
            activity.add(shot)
        }
    }

    func type(_ id: String, _ text: String) {
        let field = waitFor(id)
        field.tap()
        // Replace any text already in the field (like Android's setText), instead of appending.
        if let current = field.value as? String, !current.isEmpty, current != field.placeholderValue {
            field.typeText(String(repeating: XCUIKeyboardKey.delete.rawValue, count: current.count))
        }
        field.typeText(text)
        dismissKeyboard()
    }

    func dismissKeyboard() {
        guard app.keyboards.count > 0 else { return }
        for label in ["Return", "return", "Done", "Go"] where app.keyboards.buttons[label].exists {
            app.keyboards.buttons[label].tap()
            return
        }
    }

    /// Scrolls the screen until the element is on screen, then taps it.
    func scrollToAndTap(_ id: String, maxSwipes: Int = 10) {
        closeDevMenuIfOpen()
        var swipes = 0
        while !element(id).isHittable && swipes < maxSwipes {
            app.swipeUp()
            swipes += 1
        }
        waitFor(id).tap()
    }

    /// Lets the app's one-time prompts through: the dev-client "Open in ..." confirmation and the
    /// local-network permission (both are system alerts), and the dev client's own "Continue".
    /// Returns true if it tapped something.
    @discardableResult
    func dismissStartupPrompts() -> Bool {
        if closeDevMenuIfOpen() {
            return true
        }
        let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")
        for label in ["Open", "Allow"] where springboard.alerts.buttons[label].exists {
            springboard.alerts.buttons[label].tap()
            return true
        }
        if app.buttons["Continue"].exists {
            app.buttons["Continue"].tap()
            return true
        }
        return false
    }

    /// Walks the app back to the login screen from any state. It handles the startup prompts, closes
    /// the dev menu, goes back out of open pages, and signs out from the home tab. The app may be
    /// on any screen when a test starts, because the previous test leaves it where it stopped.
    func returnToLoginScreen(timeout: TimeInterval = 90) {
        let deadline = Date().addingTimeInterval(timeout)
        var backPresses = 0
        while Date() < deadline {
            if element("login_username").exists {
                return
            }
            if element("home_welcome_card").exists {
                signOutFromHome()
                return
            }
            if dismissStartupPrompts() {
                continue
            }
            let back = app.navigationBars.buttons.element(boundBy: 0)
            if backPresses < 8 && back.exists {
                back.tap()
                backPresses += 1
                continue
            }
            RunLoop.current.run(until: Date().addingTimeInterval(0.5))
        }
        XCTFail("The app did not reach the login screen")
    }

    private func signOutFromHome() {
        tap("tab_profile")
        tap("profile_logout")
        // The confirmation dialog is an in-app alert with a "Logout" button.
        let confirm = app.alerts.buttons["Logout"]
        XCTAssertTrue(confirm.waitForExistence(timeout: BaseScreen.timeout), "No logout confirmation")
        confirm.tap()
        waitFor("login_username")
    }
}
