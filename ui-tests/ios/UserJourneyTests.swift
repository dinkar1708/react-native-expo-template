import XCTest

/// End-to-end journeys on a debug build with the mock flavor. Each test starts on the login screen,
/// signing out first if an earlier test left a session. Screenshots are attached for every test.
///
/// The run script opens the dev client URL with `xcrun simctl openurl` before the tests start, so
/// the app is already running and loading the bundle from Metro when these tests begin.
final class UserJourneyTests: XCTestCase {
    private var app: XCUIApplication!

    override func setUpWithError() throws {
        continueAfterFailure = false
        app = XCUIApplication()
        app.activate()
        BaseScreen(app: app).returnToLoginScreen()
    }

    override func tearDown() {
        let shot = XCTAttachment(screenshot: app.screenshot())
        shot.name = testName
        shot.lifetime = .keepAlways
        add(shot)
        super.tearDown()
    }

    func testGuestCanOpenTheDashboard() {
        LoginScreen(app: app)
            .assertShown()
            .continueAsGuest()
            .assertDashboardShown()
    }

    func testSignedInUserCanSearchRepositories() {
        LoginScreen(app: app)
            .assertShown()
            .signIn(username: "dinkar1708", password: "secret12")
            .assertDashboardShown()
            .openApiIntegration()
            .searchFor("dinkar1708")
            .assertCountShown()
    }

    func testNativeModuleSampleReturnsAResult() {
        LoginScreen(app: app)
            .assertShown()
            .continueAsGuest()
            .assertDashboardShown()
            .openCodeSamples()
            .openNativeModuleSample()
            .callNativeModule()
            .assertResultShown()
    }

    /// The test name without the class and the "-[ ]" that XCTest adds, e.g. "guestCanOpenTheDashboard".
    private var testName: String {
        name.components(separatedBy: CharacterSet.alphanumerics.inverted)
            .filter { !$0.isEmpty }
            .last ?? "journey"
    }
}
