package com.example.rnexpotemplate.uitest

import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.After
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TestName
import org.junit.runner.RunWith

/**
 * End-to-end journeys on a debug build with the mock flavor. Each test starts on the login screen,
 * signing out first if an earlier test left a session. Screenshots are saved for every test.
 */
@RunWith(AndroidJUnit4::class)
class UserJourneyTest : BaseScreen() {

    @get:Rule
    val testName = TestName()

    @Before
    fun startFromLoginScreen() {
        launchApp()
        waitUntilAppReady()
        returnToLoginScreen()
    }

    @After
    fun saveScreenshot() {
        screenshot(testName.methodName)
    }

    @Test
    fun guestCanOpenTheDashboard() {
        LoginScreen()
            .assertShown()
            .continueAsGuest()
            .assertDashboardShown()
    }

    @Test
    fun signedInUserCanSearchRepositories() {
        LoginScreen()
            .assertShown()
            .signInWith(username = "dinkar1708", password = "secret12")
            .assertDashboardShown()
            .openApiIntegration()
            .searchFor("dinkar1708")
            .assertCountShown()
    }

    @Test
    fun nativeModuleSampleReturnsAResult() {
        LoginScreen()
            .assertShown()
            .continueAsGuest()
            .assertDashboardShown()
            .openCodeSamples()
            .openNativeModuleSample()
            .callNativeModule()
            .assertResultShown()
    }
}
