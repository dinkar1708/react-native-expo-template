package com.example.rnexpotemplate.uitest

import androidx.test.uiautomator.By
import androidx.test.uiautomator.Until
import org.junit.Assert.assertTrue

/** Login screen: sign in with a username and password, or continue as a guest. */
class LoginScreen : BaseScreen() {
    fun assertShown(): LoginScreen {
        waitFor("login_username")
        return this
    }

    fun signInWith(username: String, password: String): HomeScreen {
        typeInto("login_username", username)
        typeInto("login_password", password)
        tap("login_submit")
        return HomeScreen()
    }

    fun continueAsGuest(): HomeScreen {
        scrollToAndTap("login_guest")
        return HomeScreen()
    }
}

/** Home tab: the welcome card and the feature list. */
class HomeScreen : BaseScreen() {
    fun assertDashboardShown(): HomeScreen {
        waitFor("home_welcome_card")
        assertTrue(textOf("home_welcome_subtitle").isNotBlank())
        return this
    }

    fun openApiIntegration(): RepositoryListScreen {
        tap("home_feature_api_integration")
        return RepositoryListScreen()
    }

    fun openCodeSamples(): SamplesListScreen {
        tap("home_feature_explore_samples")
        return SamplesListScreen()
    }
}

/** Repository list: search field and the result count. */
class RepositoryListScreen : BaseScreen() {
    fun searchFor(query: String): RepositoryListScreen {
        typeInto("repositories_search_input", query)
        return this
    }

    fun assertCountShown(): RepositoryListScreen {
        val count = textOf("repositories_count")
        assertTrue("Unexpected count text: \"$count\"", Regex("""\d+ repositories.*""").matches(count))
        return this
    }
}

/** Code samples list. */
class SamplesListScreen : BaseScreen() {
    fun openNativeModuleSample(): NativeModuleScreen {
        scrollToAndTap("sample_native-module")
        return NativeModuleScreen()
    }
}

/** Native module sample: calling the Kotlin side of `NativeConfig` through `NativeBridge`. */
class NativeModuleScreen : BaseScreen() {
    fun callNativeModule(): NativeModuleScreen {
        // The button is found by its accessibility label. It has no resource id on Android.
        device.wait(Until.findObject(By.desc("Call native module")), TIMEOUT_MS)
            ?.click()
            ?: throw AssertionError("Timed out waiting for the \"Call native module\" button")
        return this
    }

    fun assertResultShown(): NativeModuleScreen {
        waitFor("native_module_result")
        val result = textOf("native_module_result")
        assertTrue("Native call did not finish: \"$result\"", result.startsWith("Native call finished"))
        return this
    }
}
