package com.example.rnexpotemplate.uitest

import android.content.Intent
import android.net.Uri
import androidx.test.platform.app.InstrumentationRegistry
import androidx.test.uiautomator.By
import androidx.test.uiautomator.UiDevice
import androidx.test.uiautomator.UiObject2
import androidx.test.uiautomator.UiScrollable
import androidx.test.uiautomator.UiSelector
import androidx.test.uiautomator.Until
import java.io.File

/**
 * Shared helpers for the screen classes and the journey tests.
 *
 * React Native exposes a view's `testID` as its Android resource id, so every element is found
 * with the same ids the Maestro journeys use (for example `login_submit`).
 */
open class BaseScreen {
    protected val instrumentation = InstrumentationRegistry.getInstrumentation()
    protected val device: UiDevice = UiDevice.getInstance(instrumentation)

    /** The app under test. The dev and mock builds use the `.dev` package. */
    protected val appPackage: String = instrumentation.targetContext.packageName

    protected fun waitFor(testId: String, timeoutMs: Long = TIMEOUT_MS): UiObject2 =
        device.wait(Until.findObject(By.res(testId)), timeoutMs)
            ?: throw AssertionError("Timed out waiting for testID \"$testId\"")

    protected fun isShown(testId: String, timeoutMs: Long = SHORT_TIMEOUT_MS): Boolean =
        device.wait(Until.hasObject(By.res(testId)), timeoutMs)

    protected fun tap(testId: String) {
        waitFor(testId).click()
    }

    protected fun typeInto(testId: String, text: String) {
        val field = waitFor(testId)
        field.click()
        field.text = text
        // Hide the keyboard so the buttons below the field are reachable.
        device.pressBack()
    }

    /** Scrolls the first scrollable container until the element is on screen, then taps it. */
    protected fun scrollToAndTap(testId: String) {
        if (!isShown(testId)) {
            UiScrollable(UiSelector().scrollable(true))
                .scrollIntoView(UiSelector().resourceId(testId))
        }
        waitFor(testId).click()
    }

    protected fun textOf(testId: String): String = waitFor(testId).text.orEmpty()

    /** Saves a screenshot in the app's external files folder, where the run script pulls it from. */
    protected fun screenshot(name: String) {
        val dir = File(instrumentation.targetContext.getExternalFilesDir(null), "ui-test")
        dir.mkdirs()
        device.takeScreenshot(File(dir, "$name.png"))
    }

    /**
     * Opens the app and points the dev client at the Metro server on this machine (through
     * `adb reverse tcp:8081`). Without the URL the dev launcher would be shown instead.
     *
     * Do not clear the app data from here: `pm clear` kills the instrumented app process.
     * The run script clears the data once, before the instrumentation starts.
     */
    protected fun launchApp() {
        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(DEV_CLIENT_URL))
            .setPackage(appPackage)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        instrumentation.targetContext.startActivity(intent)
    }

    /**
     * Signs out through the Profile tab if a previous test left a session, so every test starts on
     * the login screen. Going back first leaves any open sample or feature page.
     */
    protected fun returnToLoginScreen() {
        var backPresses = 0
        while (!isShown("login_username", 500) && !isShown("home_welcome_card", 500) &&
            backPresses < MAX_BACK_PRESSES
        ) {
            device.pressBack()
            backPresses++
        }
        if (isShown("login_username", 500)) {
            return
        }
        tap("tab_profile")
        tap("profile_logout")
        // The confirmation dialog's positive button (the Android alert's button1).
        device.wait(Until.findObject(By.res("android:id/button1")), TIMEOUT_MS)
            ?.click()
            ?: throw AssertionError("The logout confirmation did not appear")
        waitFor("login_username")
    }

    /**
     * Clears the one-time prompts that a debug build shows on first launch (the nearby-devices
     * permission and the dev-client "Continue" button), then waits for the login or home screen.
     */
    protected fun waitUntilAppReady() {
        val deadline = System.currentTimeMillis() + APP_READY_TIMEOUT_MS
        while (System.currentTimeMillis() < deadline) {
            if (isShown("login_username", 500) || isShown("home_welcome_card", 500)) {
                return
            }
            val allow = device.findObject(UiSelector().resourceId(PERMISSION_ALLOW_ID))
            if (allow.exists()) {
                allow.click()
                continue
            }
            val continueButton = device.findObject(UiSelector().text("Continue"))
            if (continueButton.exists()) {
                continueButton.click()
                continue
            }
            // Debug builds can open the React Native dev menu over the first screen. Close it.
            if (device.findObject(UiSelector().text("Toggle element inspector")).exists()) {
                device.pressBack()
            }
        }
        throw AssertionError("The app did not reach the login or home screen")
    }

    companion object {
        const val TIMEOUT_MS = 20_000L
        const val SHORT_TIMEOUT_MS = 2_000L
        private const val APP_READY_TIMEOUT_MS = 90_000L
        private const val MAX_BACK_PRESSES = 6
        private const val PERMISSION_ALLOW_ID =
            "com.android.permissioncontroller:id/permission_allow_button"
        private const val DEV_CLIENT_URL =
            "exp+rn-expo-template://expo-development-client/?url=http%3A%2F%2F127.0.0.1%3A8081"
    }
}
