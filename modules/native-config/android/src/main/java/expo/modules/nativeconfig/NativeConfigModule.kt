package expo.modules.nativeconfig

import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Receives build-time configuration from JavaScript (see `src/core/native/nativeBridge.ts`).
 * This is the Expo module version of the MethodChannel handler in the Flutter template.
 */
class NativeConfigModule : Module() {
  // Kept in memory only. Never log it.
  @Volatile
  private var googleMapsApiKey: String? = null

  override fun definition() = ModuleDefinition {
    Name("NativeConfig")

    // Passes the Google Maps API key to the native layer.
    AsyncFunction("initGoogleMaps") { apiKey: String ->
      val trimmed = apiKey.trim()
      if (trimmed.isEmpty()) {
        throw EmptyApiKeyException()
      }
      googleMapsApiKey = trimmed

      // TODO: when you add the Google Maps SDK, pass the key to it here.
      return@AsyncFunction "stored"
    }
  }
}

internal class EmptyApiKeyException :
  CodedException("The API key must not be empty")
